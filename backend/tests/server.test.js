const { describe, it, beforeEach, afterEach } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');

const defaultApp = require('../server');
const { createApp } = defaultApp;

function makeTempDir() {
    return fs.mkdtempSync(path.join(os.tmpdir(), 'asp-backend-test-'));
}

async function startServer(app) {
    return new Promise((resolve) => {
        const server = app.listen(0, '127.0.0.1', () => {
            const addr = server.address();
            resolve({
                server,
                baseUrl: `http://127.0.0.1:${addr.port}`,
                close: () => new Promise((res) => server.close(res))
            });
        });
    });
}

function signRazorpay(orderId, paymentId, secret) {
    return crypto
        .createHmac('sha256', secret)
        .update(`${orderId}|${paymentId}`)
        .digest('hex');
}

describe('ASP Parivaar Backend API', () => {
    let tempDir;
    let activeServers = [];

    beforeEach(() => {
        tempDir = makeTempDir();
        activeServers = [];
    });

    afterEach(async () => {
        for (const srv of activeServers) {
            await srv.close();
        }
        fs.rmSync(tempDir, { recursive: true, force: true });
    });

    async function boot(overrides = {}) {
        const app = createApp({ DATA_DIR: tempDir, ...overrides });
        app.initStorage();
        const srv = await startServer(app);
        activeServers.push(srv);
        return { app, ...srv };
    }

    it('returns JSON service info on GET / and does not expose static/config files', async () => {
        const { baseUrl } = await boot();

        const rootRes = await fetch(`${baseUrl}/`);
        assert.equal(rootRes.status, 200);
        assert.deepEqual(await rootRes.json(), { status: 'ok', service: 'ASP Parivaar API' });

        const healthRes = await fetch(`${baseUrl}/api/health`);
        assert.equal(healthRes.status, 200);
        const healthBody = await healthRes.json();
        assert.equal(healthBody.success, true);
        assert.equal(healthBody.status, 'online');

        for (const sensitivePath of ['/package.json', '/server.js', '/.env', '/next.config.ts', '/backend/server.js', '/data/donations.json']) {
            const res = await fetch(`${baseUrl}${sensitivePath}`);
            assert.equal(res.status, 404, `${sensitivePath} should return 404`);
            const body = await res.json();
            assert.equal(body.success, false);
        }
    });

    it('isolates storage to DATA_DIR without touching backend/data on require', async () => {
        const repoDonationsPath = path.resolve(__dirname, '..', 'data', 'donations.json');
        const beforeStat = fs.statSync(repoDonationsPath);

        const { baseUrl } = await boot();
        const res = await fetch(`${baseUrl}/api/volunteer/join`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName: 'Isolated Test', mobile: '9876543210' })
        });
        assert.equal(res.status, 200);

        const afterStat = fs.statSync(repoDonationsPath);
        assert.equal(afterStat.mtimeMs, beforeStat.mtimeMs);
        assert.equal(fs.existsSync(path.join(tempDir, 'volunteers.json')), true);
    });

    it('fails closed in NODE_ENV=production when ADMIN_PIN or Razorpay credentials are unset or placeholders', async () => {
        const { baseUrl } = await boot({
            NODE_ENV: 'production',
            ADMIN_PIN: '',
            RAZORPAY_KEY_ID: 'your_razorpay_key_id_here',
            RAZORPAY_KEY_SECRET: 'your_razorpay_key_secret_here'
        });

        // Admin must not fall back to 'asp2025'
        for (const endpoint of ['/api/donations/history', '/api/volunteer/all', '/api/contact/all']) {
            const res = await fetch(`${baseUrl}${endpoint}`, {
                headers: { 'x-admin-pin': 'asp2025' }
            });
            assert.equal(res.status, 503);
            const body = await res.json();
            assert.equal(body.success, false);
        }

        const createRes = await fetch(`${baseUrl}/api/payment/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 500 })
        });
        assert.equal(createRes.status, 503);
        assert.equal((await createRes.json()).success, false);

        const verifyRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: 'order_123',
                razorpay_payment_id: 'pay_123',
                razorpay_signature: 'a'.repeat(64),
                donationData: { amount: 500 }
            })
        });
        assert.equal(verifyRes.status, 503);
        assert.equal((await verifyRes.json()).success, false);
    });

    it('enforces timing-safe admin PIN auth and per-IP rate limiting', async () => {
        const { baseUrl } = await boot({
            NODE_ENV: 'production',
            ADMIN_PIN: 'super-secret-pin-9988',
            ADMIN_RATE_LIMIT_MAX: 3,
            RAZORPAY_KEY_ID: 'rzp_test_123',
            RAZORPAY_KEY_SECRET: 'secret_123',
            razorpayClient: { orders: { create: async (p) => ({ id: 'order_1', ...p }) } }
        });

        // Wrong PIN rejected with 401
        for (let i = 0; i < 3; i++) {
            const failRes = await fetch(`${baseUrl}/api/donations/history`, {
                headers: { 'x-admin-pin': 'wrong-pin' }
            });
            assert.equal(failRes.status, 401);
        }

        // 4th attempt is rate-limited with 429 even if PIN is right
        const blockedRes = await fetch(`${baseUrl}/api/donations/history`, {
            headers: { 'x-admin-pin': 'super-secret-pin-9988' }
        });
        assert.equal(blockedRes.status, 429);
        assert.ok(blockedRes.headers.get('retry-after'));

        // Fresh app instance with valid Bearer token succeeds
        const { baseUrl: baseUrl2 } = await boot({
            NODE_ENV: 'production',
            ADMIN_PIN: 'super-secret-pin-9988',
            RAZORPAY_KEY_ID: 'rzp_test_123',
            RAZORPAY_KEY_SECRET: 'secret_123',
            razorpayClient: { orders: { create: async (p) => ({ id: 'order_1', ...p }) } }
        });

        const okRes = await fetch(`${baseUrl2}/api/volunteer/all`, {
            headers: { Authorization: 'Bearer super-secret-pin-9988' }
        });
        assert.equal(okRes.status, 200);
        const okBody = await okRes.json();
        assert.equal(okBody.success, true);
        assert.ok(Array.isArray(okBody.data));
    });

    it('validates donation amounts strictly and tracks simulated orders in non-production', async () => {
        const { baseUrl } = await boot({ NODE_ENV: 'development', RAZORPAY_KEY_SECRET: 'your_razorpay_key_secret_here' });

        for (const badAmount of ['100abc', 'Infinity', -10, 0, 10000001, '', true, null]) {
            const res = await fetch(`${baseUrl}/api/payment/create-order`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount: badAmount })
            });
            assert.equal(res.status, 400, `Expected 400 for amount=${JSON.stringify(badAmount)}`);
        }

        // Create valid simulated order
        const orderRes = await fetch(`${baseUrl}/api/payment/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 500 })
        });
        assert.equal(orderRes.status, 200);
        const { order } = await orderRes.json();
        assert.ok(order.id.startsWith('order_sim_'));
        assert.equal(order.amount, 50000);

        // Untracked simulated order rejected
        const untrackedRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: 'order_sim_forged',
                razorpay_payment_id: 'pay_sim_1',
                donationData: { amount: 500 }
            })
        });
        assert.equal(untrackedRes.status, 400);

        // Amount mismatch against tracked simulated order rejected
        const mismatchRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_sim_1',
                donationData: { amount: 9999 }
            })
        });
        assert.equal(mismatchRes.status, 400);

        // Valid simulated verify marks paymentStatus as 'Simulated' (not 'Verified')
        const verifyRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_sim_valid_1',
                donationData: { fullName: 'Test Donor', amount: 500 }
            })
        });
        assert.equal(verifyRes.status, 200);
        const verifyBody = await verifyRes.json();
        assert.equal(verifyBody.success, true);
        assert.equal(verifyBody.donation.paymentStatus, 'Simulated');
        assert.equal(verifyBody.donation.amount, 500);

        // Replay deduplication
        const replayRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_sim_valid_1',
                donationData: { fullName: 'Test Donor', amount: 500 }
            })
        });
        assert.equal(replayRes.status, 409);
    });

    it('enforces HMAC-SHA256 signature verification, order amount consistency, and deduplication in live Razorpay mode', async () => {
        const keySecret = 'test_rzp_live_secret_value';
        let createdCount = 0;
        const mockRazorpay = {
            orders: {
                create: async (payload) => {
                    createdCount += 1;
                    return {
                        id: `order_live_${createdCount}`,
                        entity: 'order',
                        amount: payload.amount,
                        amount_paid: 0,
                        amount_due: payload.amount,
                        currency: payload.currency,
                        receipt: payload.receipt,
                        status: 'created',
                        created_at: Math.floor(Date.now() / 1000)
                    };
                }
            }
        };

        const { baseUrl } = await boot({
            NODE_ENV: 'production',
            ADMIN_PIN: 'prod-pin-456',
            RAZORPAY_KEY_ID: 'rzp_live_testkey',
            RAZORPAY_KEY_SECRET: keySecret,
            razorpayClient: mockRazorpay
        });

        const orderRes = await fetch(`${baseUrl}/api/payment/create-order`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: 1500 })
        });
        assert.equal(orderRes.status, 200);
        const { order } = await orderRes.json();
        assert.equal(order.id, 'order_live_1');

        // Missing signature -> 400 (cannot bypass by omitting signature!)
        const missingSigRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                donationData: { amount: 1500 }
            })
        });
        assert.equal(missingSigRes.status, 400);

        // Short/malformed signature -> 403 (must not throw RangeError 500)
        const shortSigRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                razorpay_signature: 'short_sig',
                donationData: { amount: 1500 }
            })
        });
        assert.equal(shortSigRes.status, 403);

        // Wrong 64-char hex signature -> 403
        const wrongSigRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                razorpay_signature: '0'.repeat(64),
                donationData: { amount: 1500 }
            })
        });
        assert.equal(wrongSigRes.status, 403);

        const validSig = signRazorpay(order.id, 'pay_live_1', keySecret);

        // Tampered amount vs tracked order -> 400
        const tamperedAmtRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                razorpay_signature: validSig,
                donationData: { amount: 1 }
            })
        });
        assert.equal(tamperedAmtRes.status, 400);

        // Valid signature & matching amount -> 200 Verified
        const okRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                razorpay_signature: validSig,
                donationData: { fullName: 'Asha Devi', mobile: '9876543210', email: 'asha@example.com', amount: 1500 }
            })
        });
        assert.equal(okRes.status, 200);
        const okBody = await okRes.json();
        assert.equal(okBody.success, true);
        assert.equal(okBody.donation.paymentStatus, 'Verified');
        assert.equal(okBody.donation.amount, 1500);

        // Replay of pay_live_1 -> 409
        const dupRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: order.id,
                razorpay_payment_id: 'pay_live_1',
                razorpay_signature: validSig,
                donationData: { amount: 1500 }
            })
        });
        assert.equal(dupRes.status, 409);

        // Untracked order ID (e.g. after server restart) with valid HMAC signature and valid amount succeeds; invalid amount fails
        const untrackedSig = signRazorpay('order_after_restart', 'pay_live_2', keySecret);
        const badRestartAmt = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: 'order_after_restart',
                razorpay_payment_id: 'pay_live_2',
                razorpay_signature: untrackedSig,
                donationData: { amount: '100abc' }
            })
        });
        assert.equal(badRestartAmt.status, 400);

        const okRestartRes = await fetch(`${baseUrl}/api/payment/verify`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                razorpay_order_id: 'order_after_restart',
                razorpay_payment_id: 'pay_live_2',
                razorpay_signature: untrackedSig,
                donationData: { amount: 2500 }
            })
        });
        assert.equal(okRestartRes.status, 200);
        assert.equal((await okRestartRes.json()).donation.paymentStatus, 'Verified');
    });

    it('validates volunteer and contact submissions cleanly without crashing on whitespace or non-strings', async () => {
        const { baseUrl } = await boot({ ADMIN_PIN: 'test-pin' });

        // Whitespace / non-string / invalid mobile / invalid email on volunteer
        for (const payload of [
            { fullName: '   ', mobile: '9876543210' },
            { fullName: 123, mobile: '9876543210' },
            { fullName: 'Valid Name', mobile: 'abc' },
            { fullName: 'Valid Name', mobile: '9876543210', email: 'bad-email' },
            { fullName: 'Valid Name', mobile: '9876543210', message: { nested: true } }
        ]) {
            const res = await fetch(`${baseUrl}/api/volunteer/join`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            assert.equal(res.status, 400);
        }

        // Whitespace / non-string / invalid email on contact
        for (const payload of [
            { fullName: '   ', email: 'a@b.com', message: 'hi' },
            { fullName: 'Name', email: 'bad-email', message: 'hi' },
            { fullName: 'Name', email: 'a@b.com', message: '   ' },
            { fullName: ['Name'], email: 'a@b.com', message: 'hi' }
        ]) {
            const res = await fetch(`${baseUrl}/api/contact/submit`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            assert.equal(res.status, 400);
        }

        // Valid submissions trim whitespace
        const volRes = await fetch(`${baseUrl}/api/volunteer/join`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                fullName: '  Priya Singh  ',
                mobile: ' +91 98765 43210 ',
                email: ' priya@example.com ',
                address: ' Aliganj, Lucknow ',
                message: ' Ready to volunteer '
            })
        });
        assert.equal(volRes.status, 200);

        const volListRes = await fetch(`${baseUrl}/api/volunteer/all`, {
            headers: { 'x-admin-pin': 'test-pin' }
        });
        const volList = (await volListRes.json()).data;
        assert.equal(volList[0].fullName, 'Priya Singh');
        assert.equal(volList[0].mobile, '+91 98765 43210');
        assert.equal(volList[0].email, 'priya@example.com');
    });

    it('serializes concurrent writes without lost updates and backs up corrupt JSON files', async () => {
        const { baseUrl } = await boot({ ADMIN_PIN: 'test-pin' });

        // 15 concurrent volunteer writes
        const requests = Array.from({ length: 15 }, (_, idx) =>
            fetch(`${baseUrl}/api/volunteer/join`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    fullName: `Volunteer ${idx}`,
                    mobile: `98765432${String(idx).padStart(2, '0')}`
                })
            })
        );
        const responses = await Promise.all(requests);
        for (const res of responses) {
            assert.equal(res.status, 200);
        }

        const listRes = await fetch(`${baseUrl}/api/volunteer/all`, {
            headers: { 'x-admin-pin': 'test-pin' }
        });
        const list = (await listRes.json()).data;
        // 1 seed + 15 new = 16
        assert.equal(list.length, 16);

        // Corrupt JSON backup check
        const donationsFile = path.join(tempDir, 'donations.json');
        fs.writeFileSync(donationsFile, '{ invalid json !!!', 'utf-8');

        const donRes = await fetch(`${baseUrl}/api/donations/history`, {
            headers: { 'x-admin-pin': 'test-pin' }
        });
        assert.equal(donRes.status, 200);
        const donBody = await donRes.json();
        assert.deepEqual(donBody.data, []);

        const files = fs.readdirSync(tempDir);
        const backupFile = files.find(f => f.startsWith('donations.json.corrupt.') && f.endsWith('.bak'));
        assert.ok(backupFile, 'Expected corrupt donations.json backup file');
        assert.equal(fs.readFileSync(path.join(tempDir, backupFile), 'utf-8'), '{ invalid json !!!');
    });

    it('enforces the CORS allowlist across production and development origins', async () => {
        const { baseUrl: devUrl } = await boot({
            NODE_ENV: 'development',
            CORS_ORIGIN: 'https://staging.aspparivaar.in'
        });

        for (const allowedOrigin of [
            'https://www.aspparivaar.in',
            'https://aspparivaar.in',
            'https://asp-final-git-main.vercel.app',
            'https://staging.aspparivaar.in',
            'http://localhost:3000',
            'http://127.0.0.1:3000'
        ]) {
            const res = await fetch(`${devUrl}/api/health`, {
                headers: { Origin: allowedOrigin }
            });
            assert.equal(res.status, 200, `Expected 200 for allowed origin ${allowedOrigin}`);
            assert.equal(res.headers.get('access-control-allow-origin'), allowedOrigin);
        }

        const evilRes = await fetch(`${devUrl}/api/health`, {
            headers: { Origin: 'https://evil.example.com' }
        });
        assert.equal(evilRes.status, 403);
        assert.equal(evilRes.headers.get('access-control-allow-origin'), null);

        // In production, localhost should NOT be allowed unless explicitly in CORS_ORIGIN
        const { baseUrl: prodUrl } = await boot({
            NODE_ENV: 'production',
            ADMIN_PIN: 'prod-pin',
            RAZORPAY_KEY_ID: 'rzp_live_123',
            RAZORPAY_KEY_SECRET: 'rzp_sec_123',
            razorpayClient: { orders: { create: async (p) => ({ id: 'o1', ...p }) } }
        });

        const prodLocalRes = await fetch(`${prodUrl}/api/health`, {
            headers: { Origin: 'http://localhost:3000' }
        });
        assert.equal(prodLocalRes.status, 403);
        assert.equal(prodLocalRes.headers.get('access-control-allow-origin'), null);

        const preflightAllowed = await fetch(`${prodUrl}/api/payment/create-order`, {
            method: 'OPTIONS',
            headers: {
                Origin: 'https://www.aspparivaar.in',
                'Access-Control-Request-Method': 'POST'
            }
        });
        assert.equal(preflightAllowed.status, 204);
        assert.equal(preflightAllowed.headers.get('access-control-allow-origin'), 'https://www.aspparivaar.in');

        const badJsonRes = await fetch(`${prodUrl}/api/contact/submit`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: '{bad-json'
        });
        assert.equal(badJsonRes.status, 400);
        assert.equal((await badJsonRes.json()).success, false);
    });

    it('returns HTTP 500 without unhandledRejection when withFileLock storage fails, and recovers for subsequent requests', async () => {
        const storageTarget = path.join(tempDir, 'storage-target');
        fs.writeFileSync(storageTarget, 'not-a-directory', 'utf-8');

        const app = createApp({ DATA_DIR: storageTarget, ADMIN_PIN: 'test-pin' });
        const srv = await startServer(app);
        activeServers.push(srv);

        const unhandled = [];
        const onUnhandled = (err) => unhandled.push(err);
        process.on('unhandledRejection', onUnhandled);

        try {
            const failRes = await fetch(`${srv.baseUrl}/api/volunteer/join`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName: 'Failing Write', mobile: '9876543210' })
            });
            assert.equal(failRes.status, 500);
            const failBody = await failRes.json();
            assert.equal(failBody.success, false);

            // Allow event loop turn for Node to emit any unhandledRejection
            await new Promise((resolve) => setImmediate(resolve));
            assert.equal(unhandled.length, 0, 'Expected zero unhandledRejection events');

            // Replace blocking file with a valid directory at the exact same DATA_DIR/fp and verify recovery
            fs.unlinkSync(storageTarget);
            fs.mkdirSync(storageTarget);

            const okRes = await fetch(`${srv.baseUrl}/api/volunteer/join`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName: 'Recovered Write', mobile: '9876543210' })
            });
            assert.equal(okRes.status, 200);
            assert.equal((await okRes.json()).success, true);

            const listRes = await fetch(`${srv.baseUrl}/api/volunteer/all`, {
                headers: { 'x-admin-pin': 'test-pin' }
            });
            assert.equal(listRes.status, 200);
            const listBody = await listRes.json();
            assert.equal(listBody.data.length, 1);
            assert.equal(listBody.data[0].fullName, 'Recovered Write');
        } finally {
            process.off('unhandledRejection', onUnhandled);
        }
    });
});

// backend/server.js - Express API for Ajeevan Samarpan Parivaar (ASP Parivaar)
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
require('dotenv').config();

const PLACEHOLDER_KEY_IDS = new Set(['your_razorpay_key_id_here']);
const PLACEHOLDER_KEY_SECRETS = new Set(['your_razorpay_key_secret_here']);
const MAX_AMOUNT = 10000000;
const MAX_TRACKED_ORDERS = 5000;
const ORDER_TTL_MS = 24 * 60 * 60 * 1000;
const MAX_RATE_LIMIT_ENTRIES = 5000;

function normalizeCredential(value, placeholders) {
    if (typeof value !== 'string') return '';
    const trimmed = value.trim();
    if (!trimmed || placeholders.has(trimmed)) return '';
    return trimmed;
}

function parseValidAmount(value) {
    if (typeof value !== 'number' && typeof value !== 'string') {
        return null;
    }
    if (typeof value === 'string' && value.trim() === '') {
        return null;
    }
    const num = Number(value);
    if (!Number.isFinite(num) || num < 1 || num > MAX_AMOUNT) {
        return null;
    }
    return num;
}

function validateOptionalString(value, fieldName, maxLen) {
    if (value === undefined || value === null) return { ok: true, value: '' };
    if (typeof value !== 'string') {
        return { ok: false, message: `${fieldName} must be a string.` };
    }
    const trimmed = value.trim();
    if (trimmed.length > maxLen) {
        return { ok: false, message: `${fieldName} exceeds maximum length of ${maxLen} characters.` };
    }
    return { ok: true, value: trimmed };
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidMobile(mobile) {
    if (!/^\+?[0-9\s-]{7,20}$/.test(mobile)) return false;
    const digits = mobile.replace(/\D/g, '');
    return digits.length >= 7 && digits.length <= 15;
}

function sha256Buffer(value) {
    return crypto.createHash('sha256').update(String(value), 'utf8').digest();
}

function getSeedData() {
    const now = Date.now();
    return {
        donations: [
            {
                id: 'don_sample_01',
                date: new Date(now - 86400000 * 2).toISOString(),
                fullName: 'Ramesh Sharma',
                mobile: '9876543210',
                email: 'ramesh@example.com',
                amount: 1100,
                source: 'Razorpay Online',
                paymentStatus: 'Verified',
                transactionId: 'pay_sample_12345'
            }
        ],
        volunteers: [
            {
                id: 'vol_sample_01',
                date: new Date(now - 86400000 * 3).toISOString(),
                fullName: 'Ananya Verma',
                mobile: '9876543211',
                email: 'ananya@example.com',
                address: 'Lucknow, UP',
                message: 'Passionate about teaching underprivileged children in Lucknow.'
            }
        ],
        messages: [
            {
                id: 'msg_sample_01',
                date: new Date(now - 86400000 * 4).toISOString(),
                fullName: 'Vikram Malhotra',
                email: 'vikram@example.com',
                subject: 'Partnership with Community Youth Club',
                message: 'We would love to collaborate on your Clean & Green drives.'
            }
        ]
    };
}

function createApp(overrides = {}) {
    const env = { ...process.env, ...overrides };
    const nodeEnv = (env.NODE_ENV || 'development').trim().toLowerCase();
    const isProduction = nodeEnv === 'production';

    const rawAdminPin = typeof env.ADMIN_PIN === 'string' ? env.ADMIN_PIN.trim() : '';
    const adminPin = isProduction ? rawAdminPin : (rawAdminPin || 'asp2025');

    const razorpayKeyId = normalizeCredential(env.RAZORPAY_KEY_ID, PLACEHOLDER_KEY_IDS);
    const razorpayKeySecret = normalizeCredential(env.RAZORPAY_KEY_SECRET, PLACEHOLDER_KEY_SECRETS);

    let razorpay = overrides.razorpayClient || null;
    if (!razorpay && razorpayKeyId && razorpayKeySecret) {
        try {
            const Razorpay = require('razorpay');
            razorpay = new Razorpay({
                key_id: razorpayKeyId,
                key_secret: razorpayKeySecret
            });
        } catch (err) {
            razorpay = null;
        }
    }

    const hasRealRazorpay = Boolean(razorpay && razorpayKeyId && razorpayKeySecret);

    const extraCorsOrigins = new Set(
        String(env.CORS_ORIGIN || '')
            .split(',')
            .map(s => s.trim())
            .filter(Boolean)
    );

    const adminRateMax = Number(env.ADMIN_RATE_LIMIT_MAX) > 0 ? Number(env.ADMIN_RATE_LIMIT_MAX) : 5;
    const adminRateWindowMs = Number(env.ADMIN_RATE_LIMIT_WINDOW_MS) > 0 ? Number(env.ADMIN_RATE_LIMIT_WINDOW_MS) : 15 * 60 * 1000;

    // Storage helpers scoped to this app configuration
    function getDataDir() {
        const configured = overrides.DATA_DIR || process.env.DATA_DIR || env.DATA_DIR;
        return path.resolve(configured || path.join(__dirname, 'data'));
    }

    function getFilePath(name) {
        return path.join(getDataDir(), `${name}.json`);
    }

    const fileLocks = new Map();

    function withFileLock(fp, task) {
        const prev = fileLocks.get(fp) || Promise.resolve();
        const next = prev.then(() => task(), () => task());
        const cleanup = next.catch(() => {}).finally(() => {
            if (fileLocks.get(fp) === cleanup) {
                fileLocks.delete(fp);
            }
        });
        fileLocks.set(fp, cleanup);
        return next;
    }

    function ensureDir(dir) {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    }

    function readJsonFileSync(fp, name, defaultData = []) {
        if (!fs.existsSync(fp)) {
            return Array.isArray(defaultData) ? [...defaultData] : defaultData;
        }
        try {
            const raw = fs.readFileSync(fp, 'utf-8');
            const parsed = JSON.parse(raw);
            if (Array.isArray(defaultData) && !Array.isArray(parsed)) {
                throw new Error(`${name}.json does not contain a JSON array`);
            }
            return parsed;
        } catch (err) {
            console.error(`Error reading ${name}.json:`, err.message);
            try {
                const backupPath = `${fp}.corrupt.${Date.now()}.${crypto.randomBytes(3).toString('hex')}.bak`;
                if (fs.existsSync(fp)) {
                    fs.renameSync(fp, backupPath);
                    console.error(`Backed up corrupt ${name}.json to ${backupPath}`);
                }
            } catch (backupErr) {
                console.error(`Failed to back up corrupt ${name}.json:`, backupErr.message);
            }
            return Array.isArray(defaultData) ? [...defaultData] : defaultData;
        }
    }

    function writeJsonAtomicSync(fp, data) {
        ensureDir(path.dirname(fp));
        const tmpFp = `${fp}.${process.pid}.${Date.now()}.${crypto.randomBytes(4).toString('hex')}.tmp`;
        try {
            fs.writeFileSync(tmpFp, JSON.stringify(data, null, 2), 'utf-8');
            fs.renameSync(tmpFp, fp);
            return true;
        } catch (err) {
            try {
                if (fs.existsSync(tmpFp)) fs.unlinkSync(tmpFp);
            } catch (_) {
                // ignore cleanup failure
            }
            throw err;
        }
    }

    async function readData(name, defaultData = []) {
        const dir = getDataDir();
        const fp = getFilePath(name);
        return withFileLock(fp, () => {
            ensureDir(dir);
            return readJsonFileSync(fp, name, defaultData);
        });
    }

    async function updateData(name, updater, defaultData = []) {
        const dir = getDataDir();
        const fp = getFilePath(name);
        return withFileLock(fp, async () => {
            ensureDir(dir);
            const current = readJsonFileSync(fp, name, defaultData);
            const outcome = await updater(current);
            if (outcome && outcome.abort) {
                return outcome;
            }
            const nextData = outcome && Object.prototype.hasOwnProperty.call(outcome, 'data') ? outcome.data : outcome;
            writeJsonAtomicSync(fp, nextData);
            return outcome;
        });
    }

    function initStorage() {
        const dir = getDataDir();
        ensureDir(dir);
        const seeds = getSeedData();
        for (const [name, seed] of Object.entries(seeds)) {
            const fp = getFilePath(name);
            if (!fs.existsSync(fp)) {
                writeJsonAtomicSync(fp, seed);
            }
        }
    }

    // Tracked orders & auth rate limiter
    const trackedOrders = new Map();
    const authAttempts = new Map();

    function trackOrder(orderId, info) {
        const now = Date.now();
        if (trackedOrders.size >= MAX_TRACKED_ORDERS) {
            for (const [key, val] of trackedOrders.entries()) {
                if (now - val.createdAt > ORDER_TTL_MS || trackedOrders.size >= MAX_TRACKED_ORDERS) {
                    trackedOrders.delete(key);
                }
                if (trackedOrders.size < MAX_TRACKED_ORDERS) break;
            }
        }
        trackedOrders.set(orderId, { ...info, createdAt: now });
    }

    function pruneAuthAttempts(now) {
        if (authAttempts.size < MAX_RATE_LIMIT_ENTRIES) return;
        for (const [ip, entry] of authAttempts.entries()) {
            if (entry.resetAt <= now) {
                authAttempts.delete(ip);
            }
        }
        while (authAttempts.size >= MAX_RATE_LIMIT_ENTRIES) {
            const oldestKey = authAttempts.keys().next().value;
            if (!oldestKey) break;
            authAttempts.delete(oldestKey);
        }
    }

    function isOriginAllowed(origin) {
        if (!origin) return true;
        if (origin === 'https://www.aspparivaar.in' || origin === 'https://aspparivaar.in') {
            return true;
        }
        if (extraCorsOrigins.has(origin)) {
            return true;
        }
        if (/^https:\/\/[a-z0-9-]+\.vercel\.app$/i.test(origin)) {
            return true;
        }
        if (!isProduction && /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d{1,5})?$/i.test(origin)) {
            return true;
        }
        return false;
    }

    const app = express();
    app.set('trust proxy', 1);

    app.use(cors({
        origin(origin, callback) {
            if (isOriginAllowed(origin)) {
                return callback(null, true);
            }
            return callback(new Error('CORS origin not allowed'));
        }
    }));
    app.use(express.json({ limit: '1mb' }));
    app.use(express.urlencoded({ extended: true, limit: '1mb' }));

    function requireAdmin(req, res, next) {
        if (isProduction && !adminPin) {
            return res.status(503).json({
                success: false,
                message: 'Admin authentication is not configured on the server.'
            });
        }

        const ip = req.ip || (req.socket && req.socket.remoteAddress) || 'unknown';
        const now = Date.now();
        const entry = authAttempts.get(ip);

        if (entry && entry.resetAt > now && entry.count >= adminRateMax) {
            const retrySeconds = Math.max(1, Math.ceil((entry.resetAt - now) / 1000));
            res.set('Retry-After', String(retrySeconds));
            return res.status(429).json({
                success: false,
                message: 'Too many failed admin authentication attempts. Please try again later.'
            });
        }

        const rawHeaderPin = req.headers['x-admin-pin'];
        const headerPin = typeof rawHeaderPin === 'string'
            ? rawHeaderPin.trim()
            : Array.isArray(rawHeaderPin) && typeof rawHeaderPin[0] === 'string'
                ? rawHeaderPin[0].trim()
                : '';

        const authHeader = typeof req.headers['authorization'] === 'string' ? req.headers['authorization'] : '';
        let token = '';
        if (authHeader.startsWith('Bearer ')) {
            token = authHeader.substring(7).trim();
        }

        const provided = headerPin || token;

        let isValid = false;
        if (provided && adminPin) {
            const providedDigest = sha256Buffer(provided);
            const expectedDigest = sha256Buffer(adminPin);
            if (providedDigest.length === expectedDigest.length) {
                isValid = crypto.timingSafeEqual(providedDigest, expectedDigest);
            }
        }

        if (isValid) {
            authAttempts.delete(ip);
            return next();
        }

        pruneAuthAttempts(now);
        const current = entry && entry.resetAt > now
            ? entry
            : { count: 0, resetAt: now + adminRateWindowMs };
        current.count += 1;
        authAttempts.set(ip, current);

        return res.status(401).json({ success: false, message: 'Unauthorized: Invalid or missing Admin PIN' });
    }

    // Root service status endpoint (no static file serving)
    app.get('/', (req, res) => {
        res.json({ status: 'ok', service: 'ASP Parivaar API' });
    });

    // 1. Health Check
    app.get('/api/health', (req, res) => {
        res.json({
            success: true,
            service: 'Ajeevan Samarpan Parivaar Backend',
            status: 'online',
            timestamp: new Date().toISOString()
        });
    });

    // 2. Razorpay Order Creation
    app.post('/api/payment/create-order', async (req, res) => {
        try {
            if (isProduction && !hasRealRazorpay) {
                return res.status(503).json({
                    success: false,
                    message: 'Payment gateway is not configured on the server.'
                });
            }

            const body = (req.body && typeof req.body === 'object') ? req.body : {};
            const parsedAmount = parseValidAmount(body.amount);
            if (parsedAmount === null) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid donation amount. Must be between ₹1 and ₹1,00,00,000.'
                });
            }

            const amountInPaise = Math.round(parsedAmount * 100);

            if (hasRealRazorpay) {
                const order = await razorpay.orders.create({
                    amount: amountInPaise,
                    currency: 'INR',
                    receipt: `rcpt_${Date.now()}`,
                    notes: { purpose: 'Donation to ASP Parivaar' }
                });
                if (order && order.id) {
                    trackOrder(order.id, { amount: parsedAmount, amountInPaise, mode: 'live' });
                }
                return res.json({ success: true, order });
            }

            const simulatedOrder = {
                id: `order_sim_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`,
                entity: 'order',
                amount: amountInPaise,
                amount_paid: 0,
                amount_due: amountInPaise,
                currency: 'INR',
                receipt: `rcpt_${Date.now()}`,
                status: 'created',
                created_at: Math.floor(Date.now() / 1000)
            };
            trackOrder(simulatedOrder.id, { amount: parsedAmount, amountInPaise, mode: 'simulated' });
            return res.json({ success: true, order: simulatedOrder });
        } catch (err) {
            console.error('Order creation error:', err);
            return res.status(500).json({ success: false, message: 'Failed to create payment order.' });
        }
    });

    // 3. Payment Verification & Receipt Recording
    app.post('/api/payment/verify', async (req, res) => {
        try {
            if (isProduction && !hasRealRazorpay) {
                return res.status(503).json({
                    success: false,
                    message: 'Payment verification is not configured on the server.'
                });
            }

            const body = (req.body && typeof req.body === 'object') ? req.body : {};
            const { razorpay_order_id, razorpay_payment_id, razorpay_signature, donationData } = body;

            const paymentId = typeof razorpay_payment_id === 'string' ? razorpay_payment_id.trim() : '';
            if (!paymentId || paymentId.length > 128) {
                return res.status(400).json({ success: false, message: 'Missing or invalid payment ID.' });
            }

            const orderId = typeof razorpay_order_id === 'string' ? razorpay_order_id.trim() : '';
            if (!orderId || orderId.length > 128) {
                return res.status(400).json({ success: false, message: 'Missing or invalid order ID.' });
            }

            if (donationData !== undefined && (typeof donationData !== 'object' || donationData === null || Array.isArray(donationData))) {
                return res.status(400).json({ success: false, message: 'Invalid donation data.' });
            }
            const donor = donationData || {};

            const nameCheck = validateOptionalString(donor.fullName, 'Full name', 120);
            if (!nameCheck.ok) return res.status(400).json({ success: false, message: nameCheck.message });
            const mobileCheck = validateOptionalString(donor.mobile, 'Mobile', 20);
            if (!mobileCheck.ok) return res.status(400).json({ success: false, message: mobileCheck.message });
            const emailCheck = validateOptionalString(donor.email, 'Email', 254);
            if (!emailCheck.ok) return res.status(400).json({ success: false, message: emailCheck.message });
            if (emailCheck.value && emailCheck.value !== '-' && !isValidEmail(emailCheck.value)) {
                return res.status(400).json({ success: false, message: 'Invalid donor email address.' });
            }

            const trackedOrder = trackedOrders.get(orderId);
            let isVerified = false;
            let paymentStatus = 'Flagged';
            let verifiedAmount = null;

            if (hasRealRazorpay) {
                if (typeof razorpay_signature !== 'string' || !razorpay_signature.trim()) {
                    return res.status(400).json({ success: false, message: 'Missing payment signature.' });
                }
                const signature = razorpay_signature.trim();
                if (!/^[0-9a-f]{64}$/i.test(signature)) {
                    return res.status(403).json({ success: false, message: 'Invalid payment signature format.' });
                }

                const expectedSigBuf = crypto
                    .createHmac('sha256', razorpayKeySecret)
                    .update(`${orderId}|${paymentId}`)
                    .digest();
                const providedSigBuf = Buffer.from(signature, 'hex');

                if (expectedSigBuf.length !== providedSigBuf.length || !crypto.timingSafeEqual(expectedSigBuf, providedSigBuf)) {
                    return res.status(403).json({ success: false, message: 'Payment signature verification failed.' });
                }

                isVerified = true;
                paymentStatus = 'Verified';

                if (donor.amount !== undefined && donor.amount !== null && donor.amount !== '') {
                    const parsedDonorAmount = parseValidAmount(donor.amount);
                    if (parsedDonorAmount === null) {
                        return res.status(400).json({ success: false, message: 'Invalid donation amount.' });
                    }
                    if (trackedOrder && Math.round(parsedDonorAmount * 100) !== trackedOrder.amountInPaise) {
                        return res.status(400).json({ success: false, message: 'Donation amount does not match created order.' });
                    }
                    verifiedAmount = parsedDonorAmount;
                } else if (trackedOrder) {
                    verifiedAmount = trackedOrder.amount;
                } else {
                    return res.status(400).json({ success: false, message: 'Donation amount is required.' });
                }
            } else {
                // Non-production simulation mode
                if (!trackedOrder || trackedOrder.mode !== 'simulated' || !orderId.startsWith('order_sim_')) {
                    return res.status(400).json({ success: false, message: 'Invalid or untracked simulated order ID.' });
                }

                if (donor.amount !== undefined && donor.amount !== null && donor.amount !== '') {
                    const parsedDonorAmount = parseValidAmount(donor.amount);
                    if (parsedDonorAmount === null) {
                        return res.status(400).json({ success: false, message: 'Invalid donation amount.' });
                    }
                    if (Math.round(parsedDonorAmount * 100) !== trackedOrder.amountInPaise) {
                        return res.status(400).json({ success: false, message: 'Donation amount does not match simulated order.' });
                    }
                }

                verifiedAmount = trackedOrder.amount;
                paymentStatus = 'Simulated';
            }

            const newDonation = {
                id: `don_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
                date: new Date().toISOString(),
                fullName: nameCheck.value || 'Generous Donor',
                mobile: mobileCheck.value || '-',
                email: emailCheck.value || '-',
                amount: verifiedAmount,
                source: 'Razorpay Online',
                paymentStatus: isVerified ? 'Verified' : paymentStatus,
                transactionId: paymentId,
                orderId
            };

            const result = await updateData('donations', (donations) => {
                const existing = donations.find(d => d.transactionId === paymentId);
                if (existing) {
                    return { abort: true, duplicate: true, existing };
                }
                const next = [newDonation, ...donations];
                return { data: next, donation: newDonation };
            }, []);

            if (result.duplicate) {
                return res.status(409).json({
                    success: false,
                    message: 'Duplicate transaction: payment already recorded.',
                    donation: result.existing
                });
            }

            return res.json({
                success: true,
                message: 'Payment recorded successfully.',
                donation: result.donation
            });
        } catch (err) {
            console.error('Verification error:', err);
            return res.status(500).json({ success: false, message: 'Error processing payment verification.' });
        }
    });

    // 4. Volunteer Registration
    app.post('/api/volunteer/join', async (req, res) => {
        try {
            const body = (req.body && typeof req.body === 'object') ? req.body : {};
            const { fullName, mobile, email, address, message } = body;

            if (typeof fullName !== 'string' || typeof mobile !== 'string') {
                return res.status(400).json({ success: false, message: 'Name and mobile number are required.' });
            }

            const cleanName = fullName.trim();
            const cleanMobile = mobile.trim();
            if (!cleanName || !cleanMobile) {
                return res.status(400).json({ success: false, message: 'Name and mobile number are required.' });
            }
            if (cleanName.length > 120) {
                return res.status(400).json({ success: false, message: 'Full name must be 120 characters or fewer.' });
            }
            if (!isValidMobile(cleanMobile)) {
                return res.status(400).json({ success: false, message: 'Please provide a valid mobile number.' });
            }

            const emailCheck = validateOptionalString(email, 'Email', 254);
            if (!emailCheck.ok) return res.status(400).json({ success: false, message: emailCheck.message });
            if (emailCheck.value && !isValidEmail(emailCheck.value)) {
                return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
            }

            const addressCheck = validateOptionalString(address, 'Address', 300);
            if (!addressCheck.ok) return res.status(400).json({ success: false, message: addressCheck.message });

            const messageCheck = validateOptionalString(message, 'Message', 2000);
            if (!messageCheck.ok) return res.status(400).json({ success: false, message: messageCheck.message });

            const newVolunteer = {
                id: `vol_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
                date: new Date().toISOString(),
                fullName: cleanName,
                mobile: cleanMobile,
                email: emailCheck.value,
                address: addressCheck.value,
                message: messageCheck.value
            };

            await updateData('volunteers', (volunteers) => [newVolunteer, ...volunteers], []);
            return res.json({ success: true, message: 'Volunteer application submitted successfully.' });
        } catch (err) {
            console.error('Volunteer submission error:', err);
            return res.status(500).json({ success: false, message: 'Error saving application.' });
        }
    });

    // 5. Contact Form Submission
    app.post('/api/contact/submit', async (req, res) => {
        try {
            const body = (req.body && typeof req.body === 'object') ? req.body : {};
            const { fullName, email, subject, message } = body;

            if (typeof fullName !== 'string' || typeof email !== 'string' || typeof message !== 'string') {
                return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
            }

            const cleanName = fullName.trim();
            const cleanEmail = email.trim();
            const cleanMessage = message.trim();

            if (!cleanName || !cleanEmail || !cleanMessage) {
                return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
            }
            if (cleanName.length > 120) {
                return res.status(400).json({ success: false, message: 'Full name must be 120 characters or fewer.' });
            }
            if (cleanEmail.length > 254 || !isValidEmail(cleanEmail)) {
                return res.status(400).json({ success: false, message: 'Please provide a valid email address.' });
            }
            if (cleanMessage.length > 5000) {
                return res.status(400).json({ success: false, message: 'Message must be 5000 characters or fewer.' });
            }

            const subjectCheck = validateOptionalString(subject, 'Subject', 200);
            if (!subjectCheck.ok) return res.status(400).json({ success: false, message: subjectCheck.message });

            const newMessage = {
                id: `msg_${Date.now()}_${crypto.randomBytes(3).toString('hex')}`,
                date: new Date().toISOString(),
                fullName: cleanName,
                email: cleanEmail,
                subject: subjectCheck.value || 'Website Inquiry',
                message: cleanMessage
            };

            await updateData('messages', (messages) => [newMessage, ...messages], []);
            return res.json({ success: true, message: 'Message sent successfully.' });
        } catch (err) {
            console.error('Contact submission error:', err);
            return res.status(500).json({ success: false, message: 'Error saving message.' });
        }
    });

    // 6. Admin Endpoints
    app.get('/api/donations/history', requireAdmin, async (req, res) => {
        try {
            const data = await readData('donations', []);
            return res.json({ success: true, data });
        } catch (err) {
            console.error('Failed to read donations:', err);
            return res.status(500).json({ success: false, message: 'Failed to load donations.' });
        }
    });

    app.get('/api/volunteer/all', requireAdmin, async (req, res) => {
        try {
            const data = await readData('volunteers', []);
            return res.json({ success: true, data });
        } catch (err) {
            console.error('Failed to read volunteers:', err);
            return res.status(500).json({ success: false, message: 'Failed to load volunteers.' });
        }
    });

    app.get('/api/contact/all', requireAdmin, async (req, res) => {
        try {
            const data = await readData('messages', []);
            return res.json({ success: true, data });
        } catch (err) {
            console.error('Failed to read messages:', err);
            return res.status(500).json({ success: false, message: 'Failed to load messages.' });
        }
    });

    // 404 JSON fallback for unknown paths (no static file serving)
    app.use((req, res) => {
        return res.status(404).json({ success: false, message: 'Not found.' });
    });

    // Error handler
    app.use((err, req, res, next) => {
        if (err && err.type === 'entity.parse.failed') {
            return res.status(400).json({ success: false, message: 'Invalid JSON request body.' });
        }
        if (err && err.message === 'CORS origin not allowed') {
            return res.status(403).json({ success: false, message: 'Origin not allowed by CORS.' });
        }
        console.error('Unhandled server error:', err);
        return res.status(500).json({ success: false, message: 'Internal server error.' });
    });

    app.initStorage = initStorage;
    app.getDataDir = getDataDir;
    app.config = {
        port: env.PORT || 5000,
        nodeEnv,
        isProduction,
        adminConfigured: Boolean(adminPin),
        razorpayMode: hasRealRazorpay ? 'live' : (isProduction ? 'unconfigured' : 'simulation')
    };

    return app;
}

const app = createApp();
app.createApp = createApp;

if (require.main === module) {
    app.initStorage();
    const PORT = app.config.port;
    app.listen(PORT, () => {
        console.log('===============================================');
        console.log(` ASP Parivaar Backend Server Running on Port ${PORT}`);
        console.log(` Endpoint: http://localhost:${PORT}`);
        console.log(` Environment: ${app.config.nodeEnv}`);
        console.log(` Admin Auth: ${app.config.adminConfigured ? 'configured' : 'UNSET (fail-closed)'}`);
        console.log(` Payment Mode: ${app.config.razorpayMode}`);
        console.log('===============================================');
    });
}

module.exports = app;

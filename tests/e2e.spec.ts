import { expect, Page, test } from "@playwright/test";

const ALL_ROUTES = [
  "/",
  "/about",
  "/team",
  "/projects",
  "/gallery",
  "/volunteer",
  "/donate",
  "/download",
  "/contact",
  "/admin",
  "/workstation",
  "/newsx",
] as const;

const LEGACY_REDIRECTS: Array<{ legacy: string; target: string }> = [
  { legacy: "/index.html", target: "/" },
  { legacy: "/about.html", target: "/about" },
  { legacy: "/team.html", target: "/team" },
  { legacy: "/projects.html", target: "/projects" },
  { legacy: "/gallery.html", target: "/gallery" },
  { legacy: "/volunteer.html", target: "/volunteer" },
  { legacy: "/donate.html", target: "/donate" },
  { legacy: "/download.html", target: "/download" },
  { legacy: "/contact.html", target: "/contact" },
  { legacy: "/admin.html", target: "/admin" },
];

const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
] as const;

function attachErrorCollectors(page: Page) {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];

  page.on("console", (msg) => {
    if (msg.type() === "error") {
      const text = msg.text();
      const locUrl = msg.location()?.url || "";
      if (
        text.includes("Permissions policy violation: compute-pressure") &&
        (locUrl.includes("youtube.com") || page.url().includes("/gallery"))
      ) {
        return;
      }
      consoleErrors.push(text);
    }
  });
  page.on("pageerror", (err) => {
    pageErrors.push(err.message);
  });

  return { consoleErrors, pageErrors };
}

test.describe("1. All 12 App Router routes: status, console, overflow & spelling", () => {
  for (const route of ALL_ROUTES) {
    for (const vp of VIEWPORTS) {
      test(`${route} renders HTTP 200 with zero errors and no overflow on ${vp.name}`, async ({
        page,
      }) => {
        await page.setViewportSize({ width: vp.width, height: vp.height });
        const { consoleErrors, pageErrors } = attachErrorCollectors(page);

        const response = await page.goto(route, { waitUntil: "domcontentloaded" });
        expect(response, `Expected response for ${route}`).not.toBeNull();
        expect(response!.status()).toBe(200);

        await page.waitForLoadState("networkidle").catch(() => {});

        const layoutStats = await page.evaluate(() => {
          const doc = document.documentElement;
          const html = doc.outerHTML;
          const insecureYt = Array.from(document.querySelectorAll("a[href]"))
            .map((a) => a.getAttribute("href") || "")
            .filter((href) => href.startsWith("http://www.youtube.com"));

          return {
            scrollWidth: doc.scrollWidth,
            clientWidth: doc.clientWidth,
            hasTypoDomain: html.includes("aspparivar.in"),
            insecureYt,
          };
        });

        expect(
          layoutStats.scrollWidth,
          `Horizontal overflow on ${route} (${vp.name}): scrollWidth=${layoutStats.scrollWidth} > clientWidth=${layoutStats.clientWidth}`
        ).toBeLessThanOrEqual(layoutStats.clientWidth);
        expect(layoutStats.hasTypoDomain).toBe(false);
        expect(layoutStats.insecureYt).toEqual([]);
        expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
        expect(pageErrors, `Page errors on ${route}`).toEqual([]);
      });
    }
  }

  test("mobile navigation menu opens and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/", { waitUntil: "domcontentloaded" });

    const toggleBtn = page.getByRole("button", { name: /navigation menu/i });
    await expect(toggleBtn).toBeVisible();
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");

    await toggleBtn.click();
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator("#mobile-menu")).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#mobile-menu")).toBeHidden();
  });
});

test.describe("2. Legacy *.html 308 permanent redirects", () => {
  for (const { legacy, target } of LEGACY_REDIRECTS) {
    test(`${legacy} redirects cleanly (308) to ${target}`, async ({ request }) => {
      const res = await request.get(legacy, { maxRedirects: 0 });
      expect(res.status()).toBe(308);
      const location = res.headers()["location"] || "";
      expect(location.endsWith(target)).toBe(true);
    });
  }
});

test.describe("3. Gallery lightbox, video preload & Team image fallback", () => {
  test("gallery uses preload='metadata' on videos and lightbox opens/closes with Escape without self-request", async ({
    page,
  }) => {
    const selfImgRequests: string[] = [];
    page.on("request", (req) => {
      if (req.resourceType() === "image" && new URL(req.url()).pathname === "/gallery") {
        selfImgRequests.push(req.url());
      }
    });

    await page.goto("/gallery", { waitUntil: "domcontentloaded" });

    const videos = page.locator("video");
    const videoCount = await videos.count();
    expect(videoCount).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < videoCount; i++) {
      await expect(videos.nth(i)).toHaveAttribute("preload", "metadata");
    }

    const firstPhoto = page.locator("section img[src*='/images/'], main img[src*='/images/']").first();
    await firstPhoto.click();

    const dialog = page.getByRole("dialog").or(page.locator("[aria-modal='true']"));
    await expect(dialog.first()).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog.first()).toBeHidden();
    expect(selfImgRequests).toEqual([]);
  });

  test("team page renders all 7 members without via.placeholder.com", async ({ page }) => {
    await page.goto("/team", { waitUntil: "networkidle" });

    const html = await page.content();
    expect(html).not.toContain("via.placeholder.com");

    await expect(page.getByText("Mr. Atul Kumar Mishra")).toBeVisible();
    await expect(page.getByText("SVS Praveen")).toBeVisible();

    const memberImgs = page.locator("main img, section img");
    const count = await memberImgs.count();
    expect(count).toBeGreaterThanOrEqual(7);
    for (let i = 0; i < count; i++) {
      const naturalWidth = await memberImgs
        .nth(i)
        .evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(naturalWidth).toBeGreaterThan(0);
    }
  });
});

test.describe("4. Volunteer & Contact forms (live local backend + 400 validation)", () => {
  test("volunteer form rejects whitespace client-side and surfaces backend 400 validation error instead of masking as offline", async ({
    page,
  }) => {
    await page.goto("/volunteer", { waitUntil: "domcontentloaded" });

    const nameInput = page.locator("form input[type='text']").first();
    const mobileInput = page.locator("form input[type='tel']").first();

    // Client-side whitespace check
    await nameInput.fill("   ");
    await mobileInput.fill("9876543210");
    await page.getByRole("button", { name: /submit/i }).click();
    await expect(page.locator("form").getByText(/please enter your full name/i)).toBeVisible();

    // Trigger real backend HTTP 400 (>120 chars) and confirm it is surfaced, not masked as offline
    await nameInput.fill("A".repeat(125));
    const badResPromise = page.waitForResponse(
      (res) => res.url().includes("/api/volunteer/join") && res.request().method() === "POST"
    );
    await page.getByRole("button", { name: /submit/i }).click();
    const badRes = await badResPromise;
    expect(badRes.status()).toBe(400);

    await expect(page.locator("form").getByText(/120 characters or fewer/i)).toBeVisible();
    await expect(page.locator("form")).not.toContainText(/backend is offline/i);
  });

  test("volunteer form submits valid payload to local backend", async ({ page }) => {
    await page.goto("/volunteer", { waitUntil: "domcontentloaded" });

    await page.locator("form input[type='text']").first().fill("E2E Test Volunteer");
    await page.locator("form input[type='tel']").first().fill("9876543219");
    await page.locator("form input[type='email']").first().fill("e2e.volunteer@example.com");

    const responsePromise = page.waitForResponse(
      (res) => res.url().includes("/api/volunteer/join") && res.request().method() === "POST"
    );
    await page.getByRole("button", { name: /submit/i }).click();
    const res = await responsePromise;
    expect(res.status()).toBe(200);

    await expect(page.getByText(/welcome to the family|submitted successfully/i)).toBeVisible();
  });

  test("contact form surfaces backend 400 validation error and succeeds on valid submit", async ({
    page,
  }) => {
    await page.goto("/contact", { waitUntil: "domcontentloaded" });

    // Client-side validation for whitespace/invalid email
    await page.locator("form input[type='text']").first().fill("   ");
    await page.locator("form input[type='email']").first().fill("not-an-email");
    await page.locator("form textarea").first().fill("   ");
    await page.getByRole("button", { name: /send message/i }).click();
    await expect(page.locator("form").getByText(/please enter your name/i)).toBeVisible();

    // Trigger real backend HTTP 400 (>120 chars) and confirm it is surfaced cleanly
    await page.locator("form input[type='text']").first().fill("B".repeat(125));
    await page.locator("form input[type='email']").first().fill("e2e.contact@example.com");
    await page.locator("form textarea").first().fill("Testing backend 400 handling.");

    const badResPromise = page.waitForResponse(
      (res) => res.url().includes("/api/contact/submit") && res.request().method() === "POST"
    );
    await page.getByRole("button", { name: /send message/i }).click();
    const badRes = await badResPromise;
    expect(badRes.status()).toBe(400);

    await expect(page.locator("form").getByText(/120 characters or fewer/i)).toBeVisible();
    await expect(page.locator("form")).not.toContainText(/backend is offline/i);

    await page.locator("form input[type='text']").first().fill("E2E Contact User");
    await page.locator("form input[type='email']").first().fill("e2e.contact@example.com");
    await page.getByPlaceholder(/subject/i).fill("E2E Verification");
    await page.locator("form textarea").first().fill("Testing live local backend integration.");

    const responsePromise = page.waitForResponse(
      (res) => res.url().includes("/api/contact/submit") && res.request().method() === "POST"
    );
    await page.getByRole("button", { name: /send message/i }).click();
    const res = await responsePromise;
    expect(res.status()).toBe(200);

    await expect(page.getByText(/message sent successfully/i)).toBeVisible();
  });
});

test.describe("5. Donate page: Bank/UPI, validation & Razorpay flow", () => {
  test("displays Bank of Maharashtra details, UPI QR with &cu=INR, rejects invalid amount, and completes mocked Razorpay order", async ({
    page,
  }) => {
    // Intercept Razorpay external checkout script so checkout works deterministically in E2E
    await page.route("https://checkout.razorpay.com/v1/checkout.js", async (route) => {
      await route.fulfill({
        status: 200,
        contentType: "application/javascript",
        body: `
          window.Razorpay = function(options) {
            return {
              on: function() {},
              open: function() {
                setTimeout(function() {
                  options.handler({
                    razorpay_order_id: options.order_id,
                    razorpay_payment_id: "pay_e2e_sim_001",
                    razorpay_signature: ""
                  });
                }, 20);
              }
            };
          };
        `,
      });
    });

    await page.goto("/donate", { waitUntil: "networkidle" });

    // Bank & UPI details visibility
    await expect(page.getByText("60522963631")).toBeVisible();
    await expect(page.getByText("MAHB0001249")).toBeVisible();
    await expect(page.getByText("Bank of Maharashtra")).toBeVisible();
    await expect(page.getByText("lq6y0o68gbhe@mahb")).toBeVisible();

    const qrImg = page.locator("img[src*='qrcode.png']");
    await expect(qrImg).toBeVisible();
    expect(await qrImg.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    const upiHref = await page.locator("a[href^='upi://pay']").getAttribute("href");
    expect(upiHref).toContain("&cu=INR");

    // Reject invalid/0 amount
    await page.evaluate(() => {
      document.querySelector("form")?.setAttribute("novalidate", "true");
    });
    await page.locator("form input[type='text']").first().fill("Donor E2E");
    await page.locator("form input[type='tel']").first().fill("9876543210");
    await page.locator("form input[type='number']").first().fill("0");
    await page.getByRole("button", { name: /donate via razorpay/i }).click();
    await expect(page.getByText(/valid.*amount|at least ₹1/i).first()).toBeVisible();

    // Valid donation order + verify against local backend
    await page.locator("form input[type='number']").first().fill("251");

    const createOrderPromise = page.waitForResponse((res) =>
      res.url().includes("/api/payment/create-order")
    );
    const verifyPromise = page.waitForResponse((res) =>
      res.url().includes("/api/payment/verify")
    );

    await page.getByRole("button", { name: /donate via razorpay/i }).click();

    const orderRes = await createOrderPromise;
    expect(orderRes.status()).toBe(200);
    const orderJson = await orderRes.json();
    expect(orderJson.order.id).toMatch(/^order_sim_/);

    const verifyRes = await verifyPromise;
    expect(verifyRes.status()).toBe(200);

    await expect(page.getByText("pay_e2e_sim_001")).toBeVisible();
    await expect(page.getByText(/thank you/i)).toBeVisible();
  });
});

test.describe("6. Admin Dashboard: no offline bypass, all 3 stats, safe dates & tab race guard", () => {
  test("rejects PIN (including 'asp2025') when backend is unreachable", async ({ page }) => {
    await page.route("http://localhost:5000/**", (route) => route.abort());
    await page.goto("/admin", { waitUntil: "domcontentloaded" });

    const pinInput = page.locator("input[type='password']").first();
    await expect(pinInput).not.toHaveAttribute("maxlength", "10");

    await pinInput.fill("asp2025");
    await page.getByRole("button", { name: /unlock/i }).click();

    await expect(page.getByText(/unable to reach|connection|server/i).first()).toBeVisible();
    await expect(page.getByRole("button", { name: /logout/i })).toBeHidden();
  });

  test("unlocks with valid PIN, loads all 3 stat cards, formats dates safely, and prevents stale tab race", async ({
    page,
  }) => {
    await page.goto("/admin", { waitUntil: "domcontentloaded" });

    const pinInput = page.locator("input[type='password']").first();
    await pinInput.fill("wrong-pin");
    await page.getByRole("button", { name: /unlock/i }).click();
    await expect(page.getByText(/incorrect|invalid|unauthorized/i).first()).toBeVisible();

    await pinInput.fill("asp2025");
    await page.getByRole("button", { name: /unlock/i }).click();

    await expect(page.getByRole("button", { name: /logout/i })).toBeVisible();

    // All 3 stat counts should resolve to numeric counts (none stuck at "-")
    await expect(page.locator("body")).not.toContainText("Invalid Date");
    await expect(page.getByText("Ramesh Sharma")).toBeVisible();

    const statCards = page.locator("#stat-donations, #stat-volunteers, #stat-messages");
    await expect(statCards).toHaveCount(3);
    for (let i = 0; i < 3; i++) {
      await expect(statCards.nth(i)).toHaveText(/^\d+$/);
    }

    // Simulate slow volunteers response followed by fast messages response
    await page.route("**/api/volunteer/all", async (route) => {
      await new Promise((r) => setTimeout(r, 350));
      await route.continue();
    });

    await page.getByRole("button", { name: /^volunteers$/i }).click();
    await page.getByRole("button", { name: /^messages$/i }).click();

    // Even after slow volunteers response arrives, active table must show messages (Vikram Malhotra)
    await page.waitForTimeout(500);
    await expect(page.getByText("Vikram Malhotra")).toBeVisible();
    await expect(page.getByText("Ananya Verma")).toBeHidden();
  });
});

test.describe("7. Download page: clean APK notice without dead 404 request", () => {
  test("shows APK preparation notice with zero 404 console/network errors", async ({
    page,
  }) => {
    const failed404s: string[] = [];
    const { consoleErrors } = attachErrorCollectors(page);

    page.on("response", (res) => {
      if (res.status() === 404) {
        failed404s.push(res.url());
      }
    });

    await page.goto("/download", { waitUntil: "networkidle" });
    await expect(page.locator("a[href$='asp-app.apk']")).toHaveCount(0);
    await page.getByRole("button", { name: /android|download/i }).click();

    await expect(page.getByText(/currently being prepared|early access/i)).toBeVisible();
    expect(failed404s.filter((u) => u.includes("asp-app.apk"))).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

test.describe("8. ASP Workstation (/workstation) acceptance checks", () => {
  test("renders all 14 sections, pricing, Q1-Q11 interactive FAQs, policy modal/content, and parent org link", async ({
    page,
  }) => {
    await page.goto("/workstation", { waitUntil: "networkidle" });

    const body = page.locator("body");
    await expect(body).toContainText("ASP WORKSTATION");
    await expect(body).toContainText("Your Space. Your Ambition. Your Growth.");
    await expect(body).toContainText("More Than a Workspace. An Environment for Growth.");
    await expect(body).toContainText("Creating Accessible Professional Workspaces.");
    await expect(body).toContainText("Everything Essential. All in One Place.");
    await expect(body).toContainText("DAY SHIFT");
    await expect(body).toContainText("NIGHT SHIFT");
    await expect(body).toContainText("₹2,499");
    await expect(body).toContainText("₹7,199");
    await expect(body).toContainText("₹13,499");
    await expect(body).toContainText("₹18,999");
    await expect(body).toContainText("₹23,999");
    await expect(body).toContainText("₹1,000");
    await expect(body).toContainText("Who Can Join Us?");
    await expect(body).toContainText("Why Choose ASP Workstation?");
    await expect(body).toContainText("Ajeevan Samarpan Parivaar");
    await expect(body).toContainText("समर्पण से बंधे, जीवन भर के लिए एकजुट।");
    await expect(body).toContainText("+91 99359 20617");
    await expect(body).toContainText("Give Your Ambitions the Workspace They Deserve.");
    await expect(body).toContainText("Work. Grow. Succeed.");
    await expect(body).toContainText("© 2026 ASP Workstation. All Rights Reserved.");

    // Parent org link back to "/"
    const parentLink = page
      .locator("a[href='/']")
      .filter({ hasText: /ajeevan samarpan parivaar|official|website/i })
      .first();
    await expect(parentLink).toBeVisible();

    // Q1 through Q11 FAQs present and interactive
    for (let q = 1; q <= 11; q++) {
      await expect(body).toContainText(`Q${q}.`);
    }

    const q7Trigger = page.getByRole("button", { name: /Q7\./i });
    if ((await q7Trigger.count()) > 0) {
      await q7Trigger.first().click();
      await expect(
        page.getByText(/refundable security deposit of ₹1,000 is applicable/i).first()
      ).toBeVisible();
    }

    // No dead "#" links inside workstation content/footer
    const deadHashes = await page.evaluate(() =>
      Array.from(document.querySelectorAll("a[href='#']")).map((a) => a.textContent?.trim())
    );
    expect(deadHashes).toEqual([]);

    // Policy action (modal or section) works when clicked
    const privacyBtn = page
      .getByRole("button", { name: /privacy policy/i })
      .or(page.getByRole("link", { name: /privacy policy/i }));
    await privacyBtn.first().click();
    await expect(page.getByText(/privacy policy/i).first()).toBeVisible();
  });
});

test.describe("9. ASP NewsX (/newsx) acceptance checks", () => {
  test("renders /images/asp-newsx.jpeg, Devanagari tagline, all 9 sections, corrected domain & disclaimer", async ({
    page,
  }) => {
    await page.goto("/newsx", { waitUntil: "networkidle" });

    const logo = page.locator("img[src*='asp-newsx.jpeg']").first();
    await expect(logo).toBeVisible();
    expect(await logo.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);

    const body = page.locator("body");
    await expect(body).toContainText("ASP NEWSX");
    await expect(body).toContainText("सत्य • तथ्य • समाज के लिए");
    await expect(body).toContainText("A Digital Media Initiative of Ajeevan Samarpan Parivaar");

    for (const heading of [
      "About ASP NewsX",
      "Our Vision",
      "Our Mission",
      "What We Cover",
      "Our Digital Platforms",
      "Our Approach",
      "Our Association",
      "Join Our Network",
      "Contact Us",
    ]) {
      await expect(body).toContainText(heading);
    }

    await expect(body).toContainText("Be a Voice. Share a Story. Create an Impact.");
    await expect(body).toContainText("aspparivaar@gmail.com");
    await expect(body).toContainText("www.aspparivaar.in");
    await expect(body).toContainText("© 2026 ASP NewsX. All Rights Reserved.");
    await expect(body).toContainText(
      "ASP NewsX is a social-media-focused digital content and media initiative."
    );

    const html = await page.content();
    expect(html).not.toContain("aspparivar.in");
  });
});

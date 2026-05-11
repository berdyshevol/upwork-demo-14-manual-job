import { test, expect, Page } from "@playwright/test";

async function loginAs(page: Page, email: string) {
  await page.goto("/login");
  await page.getByLabel(/email/i).fill(email);
  await page.getByRole("button", { name: /send magic link/i }).click();
  await page.getByRole("link", { name: /verify and sign in/i }).click();
  await expect(page).toHaveURL(/\/dashboard/);
}

test.describe("MyGradHub vendor discovery demo", () => {
  test("AC1a: landing page loads on mobile viewport without horizontal overflow", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 812 } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /MyGradHub/i }).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await ctx.close();
  });

  test("AC1b: landing page loads on desktop viewport without horizontal overflow", async ({ browser }) => {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const page = await ctx.newPage();
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /photographers/i }).first()).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    await ctx.close();
  });

  test("AC2: visitor filters vendors by category and city, opens a profile", async ({ page }) => {
    await page.goto("/vendors");
    // Should show all 10 seeded vendors by default
    const initialCount = await page.locator("[data-testid='vendor-card']").count();
    expect(initialCount).toBeGreaterThanOrEqual(8);

    // Filter by category=photographers
    await page.getByRole("button", { name: /^photographers$/i }).click();
    await expect(page).toHaveURL(/category=photographers/);
    const photogCount = await page.locator("[data-testid='vendor-card']").count();
    expect(photogCount).toBeGreaterThan(0);
    expect(photogCount).toBeLessThan(initialCount);

    // Filter further by city — pick a city that has at least one photographer
    await page.getByRole("button", { name: /^Boston$/ }).click();
    await expect(page).toHaveURL(/city=Boston/);
    const filteredCards = page.locator("[data-testid='vendor-card']");
    await expect(filteredCards.first()).toBeVisible();

    // Open the first profile
    await filteredCards.first().getByRole("link", { name: /view profile/i }).click();
    await expect(page).toHaveURL(/\/vendors\/[a-z0-9-]+/);
    await expect(page.getByRole("button", { name: /book now/i })).toBeVisible();
  });

  test("AC3: logged-in user completes Stripe test-mode checkout with 4242 4242 4242 4242", async ({ page }) => {
    await loginAs(page, "ada@example.com");

    await page.goto("/vendors");
    await page.locator("[data-testid='vendor-card']").first().getByRole("link", { name: /view profile/i }).click();
    await page.getByRole("button", { name: /book now/i }).click();

    // Mock Stripe Checkout page
    await expect(page).toHaveURL(/\/checkout\//);
    await expect(page.getByText("TEST MODE", { exact: true })).toBeVisible();
    await page.getByLabel(/card number/i).fill("4242 4242 4242 4242");
    await page.getByLabel(/expiry/i).fill("12 / 34");
    await page.getByLabel(/cvc/i).fill("123");
    await page.getByRole("button", { name: /pay deposit/i }).click();

    await expect(page).toHaveURL(/\/booking\/success/);
    await expect(page.getByText(/booking confirmed/i)).toBeVisible();
  });

  test("AC3-edge: declined card number is rejected by the mock checkout", async ({ page }) => {
    await loginAs(page, "ada@example.com");
    await page.goto("/vendors");
    await page.locator("[data-testid='vendor-card']").first().getByRole("link", { name: /view profile/i }).click();
    await page.getByRole("button", { name: /book now/i }).click();
    await page.getByLabel(/card number/i).fill("4000 0000 0000 0002");
    await page.getByLabel(/expiry/i).fill("12 / 34");
    await page.getByLabel(/cvc/i).fill("123");
    await page.getByRole("button", { name: /pay deposit/i }).click();
    await expect(page.getByText(/card was declined/i)).toBeVisible();
    await expect(page).not.toHaveURL(/\/booking\/success/);
  });

  test("AC4: completed booking appears in the dashboard", async ({ page }) => {
    const email = `ada+${Date.now()}@example.com`;
    await loginAs(page, email);

    await page.goto("/vendors");
    const vendorName = await page.locator("[data-testid='vendor-card']").first().getByTestId("vendor-name").textContent();
    await page.locator("[data-testid='vendor-card']").first().getByRole("link", { name: /view profile/i }).click();
    await page.getByRole("button", { name: /book now/i }).click();

    await page.getByLabel(/card number/i).fill("4242 4242 4242 4242");
    await page.getByLabel(/expiry/i).fill("12 / 34");
    await page.getByLabel(/cvc/i).fill("123");
    await page.getByRole("button", { name: /pay deposit/i }).click();
    await expect(page).toHaveURL(/\/booking\/success/);

    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: /my bookings/i })).toBeVisible();
    await expect(page.getByText(vendorName!.trim())).toBeVisible();
    await expect(page.getByText(/paid/i).first()).toBeVisible();
  });

  test("AC5: full round trip login → browse → book → dashboard completes under 60 seconds", async ({ page }) => {
    const start = Date.now();
    await loginAs(page, `racer+${Date.now()}@example.com`);
    await page.goto("/vendors");
    await page.getByRole("button", { name: /^photographers$/i }).click();
    await page.locator("[data-testid='vendor-card']").first().getByRole("link", { name: /view profile/i }).click();
    await page.getByRole("button", { name: /book now/i }).click();
    await page.getByLabel(/card number/i).fill("4242 4242 4242 4242");
    await page.getByLabel(/expiry/i).fill("12 / 34");
    await page.getByLabel(/cvc/i).fill("123");
    await page.getByRole("button", { name: /pay deposit/i }).click();
    await expect(page).toHaveURL(/\/booking\/success/);
    await page.goto("/dashboard");
    await expect(page.getByRole("heading", { name: /my bookings/i })).toBeVisible();
    const elapsed = Date.now() - start;
    expect(elapsed).toBeLessThan(60_000);
  });

  test("AC-auth: unauthenticated user is redirected from /dashboard to /login", async ({ browser }) => {
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    await page.goto("/dashboard");
    await expect(page).toHaveURL(/\/login/);
    await ctx.close();
  });
});

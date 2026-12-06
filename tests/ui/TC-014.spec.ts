import { test, expect } from "../../fixtures/test";

// Manual test case: TC-014
// Acceptance criteria: AC-14
// Expected result: The user is redirected to the "Register" page.
test("Verify Open the Register page", async ({ page }) => {
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await page.getByRole("link", { name: "Create one" }).click();
  await expect(page, "The user is redirected to the \"Register\" page.").toHaveURL(/\/register$/);
  await expect(page.getByRole("heading", { level: 1 }), "The user is redirected to the \"Register\" page.").toContainText("Create account");
});

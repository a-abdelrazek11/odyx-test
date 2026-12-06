import { test, expect } from "../../fixtures/test";

// Manual test case: TC-012
// Acceptance criteria: AC-12
// Expected result: The user is redirected to the "Reset password" page.
test("Verify Open the Reset password page", async ({ page }) => {
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await page.getByRole("link", { name: "Forgot?" }).click();
  await expect(page, "The user is redirected to the \"Reset password\" page.").toHaveURL(/\/forgot-password$/);
  await expect(page.getByText("Reset password", { exact: true }), "The user is redirected to the \"Reset password\" page.").toBeVisible();
});

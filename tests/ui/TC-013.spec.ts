import { test, expect } from "../../fixtures/test";

// Manual test case: TC-013
// Acceptance criteria: AC-13
// Expected result: The Google sign-in modal opens.
test("Verify Open the Google sign-in modal", async ({ page }) => {
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  const popupPromise = page.waitForEvent("popup");
  await page.getByRole("button", { name: "Continue with Google" }).click();
  const popup = await popupPromise;
  await expect(popup, "The Google sign-in modal opens.").toHaveURL(/accounts\.google\.com/);
});

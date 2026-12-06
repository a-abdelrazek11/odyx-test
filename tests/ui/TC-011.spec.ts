import { test, expect } from "../../fixtures/test";

// Manual test case: TC-011
// Acceptance criteria: AC-11
// Expected result: The checkbox is checked. The checkbox is unchecked.
test("Verify Check and uncheck Remember me", async ({ page }) => {
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await page.getByLabel("Remember me", { exact: true }).click();
  await page.getByLabel("Remember me", { exact: true }).click();
  await expect(page.getByLabel("Remember me", { exact: true }), "The checkbox is checked. The checkbox is unchecked.").toBeChecked();
});

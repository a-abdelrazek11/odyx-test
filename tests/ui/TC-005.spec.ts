import { LoginPage } from "../../pages/LoginPage";
import { test, expect } from "../../fixtures/test";

// Manual test case: TC-005
// Acceptance criteria: AC-5
// Expected result: The system displays "Email and password required."
test("Verify Submit with both Email and Password empty", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await loginPage.emailInput().fill("");
  await loginPage.passwordInput().fill("");
  await loginPage.signInButton().click();
  await expect(page.getByRole("status"), "The system displays \"Email and password required.\"").toHaveText("Email and password required.");
  await expect(page, "The system displays \"Email and password required.\"").toHaveURL(/\/login$/);
});

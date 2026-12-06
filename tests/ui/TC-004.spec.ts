import { LoginPage } from "../../pages/LoginPage";
import { test, expect } from "../../fixtures/test";

// Manual test case: TC-004
// Acceptance criteria: AC-4
// Expected result: The system displays "Incorrect password." The user remains on the login page.
test("Verify Log in with a registered email and an incorrect password", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await loginPage.emailInput().fill("lab@demo.com");
  await loginPage.passwordInput().fill("wrongPass1");
  await loginPage.signInButton().click();
  await expect(page.getByRole("status"), "The system displays \"Incorrect password.\" The user remains on the login page.").toHaveText("Incorrect password.");
  await expect(page, "The system displays \"Incorrect password.\" The user remains on the login page.").toHaveURL(/\/login$/);
});

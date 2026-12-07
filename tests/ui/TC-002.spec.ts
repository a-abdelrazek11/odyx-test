import { LoginPage } from "../../pages/LoginPage";
import { test, expect } from "../../fixtures/test";

// Manual test case: TC-002
// Acceptance criteria: AC-2
// Expected result: The system displays "No account found for this email. Register or use a demo account." The user remains on the login page.
test("Verify Log in with an unregistered email and an invalid password", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await loginPage.emailInput().fill("unregistered.user@example.com");
  await loginPage.passwordInput().fill("WrongPass123!");
  await loginPage.signInButton().click();
  await expect(page.getByRole("status"), "The system displays \"No account found for this email. Register or use a demo account.\" The user remains on the login page.").toHaveText("No account found for this email. Register or use a demo account.");
  await expect(page, "The system displays \"No account found for this email. Register or use a demo account.\" The user remains on the login page.").toHaveURL(/\/login$/);
});

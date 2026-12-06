import { LoginPage } from "../../pages/LoginPage";
import { test, expect } from "../../fixtures/test";

// Manual test case: TC-001
// Acceptance criteria: AC-1
// Expected result: The user is redirected to the "ODYX Admin" page.
test("Verify Log in with valid Admin credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await loginPage.emailInput().fill("admin@odyx.com");
  await loginPage.passwordInput().fill("demo12345");
  await loginPage.signInButton().click();
  await expect(page, "The user is redirected to the \"ODYX Admin\" page.").toHaveURL(/\/admin$/);
  await expect(page.getByRole("heading", { level: 1 }), "The user is redirected to the \"ODYX Admin\" page.").toContainText("Welcome back, Owner");
});

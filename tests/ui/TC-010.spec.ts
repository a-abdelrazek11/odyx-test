import { LoginPage } from "../../pages/LoginPage";
import { test, expect } from "../../fixtures/test";

// Manual test case: TC-010
// Acceptance criteria: AC-10
// Expected result: The password is masked. The password should appear. The password is masked again.
test("Verify Show and hide the password", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await loginPage.passwordInput().fill("demo12345");
  await loginPage.eyeIconButton().click();
  await page.getByRole("button", { name: "Hide password" }).click();
  await expect(loginPage.passwordInput(), "The password is masked. The password should appear. The password is masked again.").toHaveAttribute("type", "password");
});

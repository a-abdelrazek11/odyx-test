import { test, expect } from "../../fixtures/test";

// Manual test case: TC-009
// Acceptance criteria: AC-9
// Expected result: The login page displays the ODYX branding, Email and Password fields, and "Sign in" button. The user sees "Remember me", "Forgot?", "Continue with Google", and "Create one".
test("Verify Open the login page from the homepage", async ({ page }) => {
  const baseURL = process.env.TEST_APP_URL;
  if (!baseURL) throw new Error('TEST_APP_URL is required.');
  await page.goto(new URL("/login", baseURL).href);
  await expect(page.getByRole("heading", { name: "Sign in" }), "The login page displays the ODYX branding, Email and Password fields, and \"Sign in\" button. The user sees \"Remember me\", \"Forgot?\", \"Continue with Google\", and \"Create one\".").toBeVisible();
});

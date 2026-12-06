import type { Page } from '@playwright/test';

// Shared page object for: TC-001, TC-002, TC-003, TC-004, TC-005, TC-007, TC-008, TC-010
export class LoginPage {
  constructor(private readonly page: Page) {}
  emailInput() { return this.page.getByLabel("Email", { exact: true }); }
  passwordInput() { return this.page.getByLabel("Password", { exact: true }); }
  signInButton() { return this.page.getByRole("button", { name: "Sign in" }); }
  eyeIconButton() { return this.page.getByRole("button", { name: "Show password" }); }
}

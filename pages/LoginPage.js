export class LoginPage {
  constructor(page) {
    this.page = page;
    this.makeAppointmentBtn = page.getByRole('link', { name: 'Make Appointment' });
    this.usernameInput = page.getByLabel('Username');
    this.passwordInput = page.getByLabel('Password');
    this.loginBtn = page.getByRole('button', { name: 'Login' });
    this.errorMessage = page.locator('p.text-danger');
  }

  async goto() {
    await this.page.goto('https://katalon-demo-cura.herokuapp.com/');
  }

  async login(username, password) {
    await this.makeAppointmentBtn.click();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginBtn.click();
  }
}
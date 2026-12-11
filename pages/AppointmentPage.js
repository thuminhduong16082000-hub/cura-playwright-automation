export class AppointmentPage {
  constructor(page) {
    this.page = page;
    this.facilitySelect = page.getByLabel('Facility');
    this.readmissionCheckbox = page.getByRole('checkbox', { name: 'Apply for hospital readmission' });
    this.visitDateInput = page.getByRole('textbox', { name: 'Visit Date (Required)' });
    this.commentInput = page.getByRole('textbox', { name: 'Comment' });
    this.bookBtn = page.getByRole('button', { name: 'Book Appointment' });

    // Locator màn hình xác nhận (Summary)
    this.confirmationHeading = page.getByRole('heading', { name: 'Appointment Confirmation' });
    this.summaryFacility = page.locator('#facility');
    this.summaryReadmission = page.locator('#hospital_readmission');
    this.summaryProgram = page.locator('#program');
    this.summaryComment = page.locator('#comment');
  }

  async selectToday() {
    await this.visitDateInput.click();
    const dayOfMonth = String(await this.page.evaluate(() => new Date().getDate()));
    await this.page
      .locator('.datepicker-days td.day:not(.old):not(.new)')
      .getByText(dayOfMonth, { exact: true })
      .click();
  }

  async fillAppointmentForm({ facility, readmission, program, selectDate = true, comment }) {
    await this.facilitySelect.selectOption(facility);
    if (readmission) {
      await this.readmissionCheckbox.check();
    }
    await this.page.getByRole('radio', { name: program }).check();
    if (selectDate) {
      await this.selectToday();
    }
    await this.commentInput.fill(comment);
  }

  async submit() {
    await this.bookBtn.scrollIntoViewIfNeeded();
    await this.bookBtn.click();
  }
}
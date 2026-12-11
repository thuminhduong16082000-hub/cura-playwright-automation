import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { AppointmentPage } from '../pages/AppointmentPage.js';
import { HistoryPage } from '../pages/HistoryPage.js';
import appointmentData from '../test-data/appointments.json' with { type: 'json' };

test.describe('Appointment Booking Flow', () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('John Doe', 'ThisIsNotAPassword');
  });

  // 1. Data-Driven: auto create file from appointments.json
  for (const data of appointmentData) {
    test(`${data.caseId} - Make appointment  (${data.description})`, async ({ page }) => {
      const appointmentPage = new AppointmentPage(page);

      await appointmentPage.fillAppointmentForm(data);
      await appointmentPage.submit();

      await expect(page).toHaveURL(/appointment\.php#summary/, { timeout: 20000 });
      await expect(appointmentPage.confirmationHeading).toBeVisible();
      await expect(appointmentPage.summaryFacility).toHaveText(data.facility);
      await expect(appointmentPage.summaryReadmission).toHaveText(data.readmission ? 'Yes' : 'No');
      await expect(appointmentPage.summaryProgram).toHaveText(data.program);
      await expect(appointmentPage.summaryComment).toHaveText(data.comment);
    });
  }

  // 2. Negative Test: Bỏ trống Visit Date
  test('TC04 - Make appointment fail when Visit Date is empty', async ({ page }) => {
    const appointmentPage = new AppointmentPage(page);

    await appointmentPage.fillAppointmentForm({
      facility: 'Hongkong CURA Healthcare Center',
      readmission: true,
      program: 'Medicaid',
      selectDate: false,
      comment: 'Missing visit date test',
    });
    await appointmentPage.submit();

    await expect(page).not.toHaveURL(/appointment\.php#summary/);
    const isInvalid = await appointmentPage.visitDateInput.evaluate((el) => !el.checkValidity());
    expect(isInvalid).toBe(true);
  });

  // 3. End-to-End Test: Đặt lịch xong kiểm tra xuất hiện trong History
  test('TC05 - E2E: Show appoinment on History', async ({ page }) => {
    const appointmentPage = new AppointmentPage(page);
    const historyPage = new HistoryPage(page);
    const uniqueComment = `E2E Check ${Date.now()}`;

    await appointmentPage.fillAppointmentForm({
      facility: 'Seoul CURA Healthcare Center',
      readmission: false,
      program: 'Medicare',
      selectDate: true,
      comment: uniqueComment,
    });
    await appointmentPage.submit();
    await expect(page).toHaveURL(/appointment\.php#summary/, { timeout: 20000 });

    await historyPage.openHistory();
    await expect(page).toHaveURL(/history\.php#history/);
    await expect(historyPage.historyPanels.first()).toContainText('Seoul CURA Healthcare Center');
    await expect(historyPage.historyPanels.first()).toContainText(uniqueComment);
  });
});
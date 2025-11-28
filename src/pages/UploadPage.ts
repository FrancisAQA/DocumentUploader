import { Page, Locator } from '@playwright/test';

export class UploadPage {
  readonly page: Page;
  readonly header: Locator;
  readonly leftSidebar: Locator;
  readonly accountNumber: Locator;
  readonly lastName: Locator;
  readonly firstName: Locator;
  readonly phoneCountry: Locator;
  readonly phoneNumber: Locator;
  readonly dateDay: Locator;
  readonly dateMonth: Locator;
  readonly dateYear: Locator;
  readonly physicalLocation: Locator;
  readonly envelopeNumber: Locator;
  readonly fileType: Locator;
  readonly facilityType: Locator;
  readonly mediaUploadInput: Locator;
  readonly uploadButton: Locator;
  readonly cancelButton: Locator;
  readonly uploadArea: Locator;
  readonly uploadListItems: Locator;
  readonly maxFilesError: Locator;
  readonly searchBar: Locator;
  readonly notificationIcon: Locator;
  readonly profileIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = page.locator('text=UPLOAD CUSTOMER FILES, text=Upload Customer Files');
    this.leftSidebar = page.locator('.sidebar, nav[role="navigation"], text=Dashboard');

    // Flexible locators: adjust when dev provides concrete selectors
    this.accountNumber = page.locator('input[name*="account"], input[placeholder*="Account"], input[id*="account"]');
    this.lastName = page.locator('input[name*="last"], input[placeholder*="Last"], input[id*="last"]');
    this.firstName = page.locator('input[name*="first"], input[placeholder*="First"], input[id*="first"]');
    this.phoneCountry = page.locator('select[name*="country"], select[aria-label*="country"], select[id*="country"]');
    this.phoneNumber = page.locator('input[name*="phone"], input[placeholder*="Phone"], input[id*="phone"]');
    this.dateDay = page.locator('select[name*="day"], select[aria-label*="day"], select[id*="day"]');
    this.dateMonth = page.locator('select[name*="month"], select[id*="month"]');
    this.dateYear = page.locator('select[name*="year"], select[id*="year"]');

    this.physicalLocation = page.locator('select[name*="location"], select[placeholder*="Select File location"], select[id*="location"]');
    this.envelopeNumber = page.locator('input[name*="envelope"], input[placeholder*="Envelope"], input[id*="envelope"]');
    this.fileType = page.locator('select[name*="fileType"], select[placeholder*="Select File Type"], select[id*="fileType"]');
    this.facilityType = page.locator('select[name*="facility"], select[id*="facility"]');

    this.uploadArea = page.locator('.media-upload, .upload-area, text=Drag your file');
    // Generic file input
    this.mediaUploadInput = page.locator('input[type="file"]');
    this.uploadButton = page.locator('button:has-text("Upload")');
    this.cancelButton = page.locator('button:has-text("Cancel")');
    this.uploadListItems = page.locator('.upload-list .item, .upload-item, .file-item');
    this.maxFilesError = page.locator('text=You can upload up to, text=Maximum files');

    this.searchBar = page.locator('input[placeholder*="Search"], input[aria-label*="search"]');
    this.notificationIcon = page.locator('button[aria-label="notifications"], .notification, .notifications');
    this.profileIcon = page.locator('img[alt*="profile"], .user-avatar, .profile-icon, button[aria-label="user profile"]');
  }

  async goto() {
    await this.page.goto('/');
  }

  async isVisible() {
    return this.header.isVisible();
  }

  async fillPersonalInfo(info: { account?: string; last?: string; first?: string; country?: string; phone?: string }) {
    if (info.account) await this.accountNumber.fill(info.account);
    if (info.last) await this.lastName.fill(info.last);
    if (info.first) await this.firstName.fill(info.first);
    if (info.country && (await this.phoneCountry.count()) > 0) await this.phoneCountry.selectOption({ label: info.country }).catch(() => {});
    if (info.phone) await this.phoneNumber.fill(info.phone);
  }

  async fillFileInformation(info: { location?: string; envelope?: string; fileType?: string; facility?: string }) {
    if (info.location && (await this.physicalLocation.count()) > 0) await this.physicalLocation.selectOption({ label: info.location }).catch(() => {});
    if (info.envelope) await this.envelopeNumber.fill(info.envelope);
    if (info.fileType && (await this.fileType.count()) > 0) await this.fileType.selectOption({ label: info.fileType }).catch(() => {});
    if (info.facility && (await this.facilityType.count()) > 0) await this.facilityType.selectOption({ label: info.facility }).catch(() => {});
  }

  async uploadFiles(filePaths: string[] | string) {
    const paths = Array.isArray(filePaths) ? filePaths : [filePaths];
    // Ensure input exists
    if ((await this.mediaUploadInput.count()) === 0) throw new Error('file input not found');
    await this.mediaUploadInput.setInputFiles(paths.map((p) => ({ name: p.split(/[\\\/]/).pop() || p, mimeType: undefined, buffer: undefined }))).catch(async () => {
      // Fallback: provide string paths
      await this.mediaUploadInput.setInputFiles(paths);
    });
  }

  async uploadedCount() {
    return await this.uploadListItems.count();
  }

  async isUploadEnabled() {
    try {
      return !(await this.uploadButton.isDisabled());
    } catch (e) {
      return false;
    }
  }

  async clickUpload() {
    await this.uploadButton.click();
  }

  async clickCancel() {
    await this.cancelButton.click();
  }

  async hasMaxFilesError() {
    return (await this.maxFilesError.count()) > 0;
  }

  async hasLeftSidebar() {
    return (await this.leftSidebar.count()) > 0;
  }

  async hasSearchBar() {
    return (await this.searchBar.count()) > 0;
  }

  async hasNotificationIcon() {
    return (await this.notificationIcon.count()) > 0;
  }

  async hasProfileIcon() {
    return (await this.profileIcon.count()) > 0;
  }
}

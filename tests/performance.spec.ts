import { test, expect, Page } from '@playwright/test';
import { UploadPage } from '../src/pages/UploadPage';

const BASE = process.env.BASE_URL || 'http://localhost:3000';

// Basic performance checks using Navigation Timing API

test.describe('Performance checks', () => {
  test('Page load timing should be within acceptable bounds', async ({ page }: { page: Page }) => {
    const upload = new UploadPage(page);
    const start = Date.now();
    await upload.goto();
    await page.waitForLoadState('load');
    const nav = await page.evaluate(() => {
      // Use Navigation Timing API
      // @ts-ignore
      const entry = performance.getEntriesByType('navigation')[0] || performance.timing;
      return {
        startTime: entry.startTime || performance.timing.navigationStart,
        domContentLoaded: entry.domContentLoadedEventEnd || performance.timing.domContentLoadedEventEnd - performance.timing.navigationStart,
        loadEventEnd: entry.loadEventEnd || performance.timing.loadEventEnd - performance.timing.navigationStart,
      };
    });

    const total = Date.now() - start;
    test.info().log(`Measured page load wall-clock: ${total}ms, nav metrics: ${JSON.stringify(nav)}`);

    // Soft assertions: prefer < 5s loadEventEnd
    if (nav.loadEventEnd && nav.loadEventEnd > 0) {
      expect(nav.loadEventEnd).toBeLessThanOrEqual(5000);
    } else {
      expect(total).toBeLessThanOrEqual(7000);
    }
  });

  test('First byte / response time for base URL (best-effort)', async ({ request }) => {
    const t0 = Date.now();
    const resp = await request.get(BASE + '/');
    const t1 = Date.now();
    expect(resp.ok()).toBeTruthy();
    const duration = t1 - t0;
    test.info().log(`Response time: ${duration}ms`);
    // Soft threshold: 2s
    expect(duration).toBeLessThanOrEqual(2000);
  });
});

const axios = require('axios');

class TeamsReporter {
  constructor() {
    this.passed = 0;
    this.failed = 0;
    this.skipped = 0;
  }

  onTestEnd(test, result) {
    if (result.status === 'passed') this.passed += 1;
    else if (result.status === 'failed') this.failed += 1;
    else if (result.status === 'skipped') this.skipped += 1;
  }

  async onEnd(result) {
    const webhook = process.env.TEAMS_WEBHOOK_URL;
    if (!webhook) return;

    const total = this.passed + this.failed + this.skipped;
    const text = `Playwright run finished: ${total} tests — ${this.passed} passed, ${this.failed} failed, ${this.skipped} skipped.`;

    const payload = {
      text: text,
    };

    try {
      await axios.post(webhook, payload, { headers: { 'Content-Type': 'application/json' } });
    } catch (err) {
      // Do not fail the run if reporting fails
      // eslint-disable-next-line no-console
      console.error('Teams reporter failed to send webhook:', err && err.message ? err.message : err);
    }
  }
}

module.exports = TeamsReporter;

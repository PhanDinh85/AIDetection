    class Logger {
  static getTimestamp() {
    return new Date().toISOString();
  }

  static info(message) {
    console.log(`[${this.getTimestamp()}] ℹ️  INFO: ${message}`);
  }

  static success(message) {
    console.log(`[${this.getTimestamp()}] ✅ SUCCESS: ${message}`);
  }

  static warn(message) {
    console.log(`[${this.getTimestamp()}] ⚠️  WARN: ${message}`);
  }

  static error(message) {
    console.error(`[${this.getTimestamp()}] ❌ ERROR: ${message}`);
  }
}

module.exports = Logger;
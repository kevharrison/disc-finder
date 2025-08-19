/**
 * Represents a disc golf site configuration
 */
export class DiscSite {
  /**
   * Creates a new DiscSite instance
   * @param {string} key - Unique identifier for the site
   * @param {string} name - Display name of the site
   * @param {string} apiUrl - API endpoint URL
   * @param {string} address - Physical address of the site
   */
  constructor(key, name, apiUrl, address) {
    this.key = key;
    this.name = name;
    this.apiUrl = apiUrl;
    this.address = address;
  }

  /**
   * Gets the referrer URL for API calls
   * @returns {string} The base URL to use as referrer
   */
  getReferrerUrl() {
    return this.apiUrl.replace('/api/disc/', '/');
  }

  /**
   * Validates that all required fields are present
   * @returns {boolean} True if valid, false otherwise
   */
  isValid() {
    return Boolean(this.key && this.name && this.apiUrl);
  }
}
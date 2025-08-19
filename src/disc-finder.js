import { SiteRegistry } from './services/site-registry.js';
import { ApiClient } from './services/api-client.js';
import { OutputFormatter } from './formatters/output-formatter.js';

/**
 * Main service class for finding lost disc golf discs
 * Coordinates between site registry, API client, and output formatting
 */
export class DiscFinder {
  /**
   * Creates a new DiscFinder instance
   * @param {Object} options - Configuration options
   * @param {boolean} options.verbose - Enable verbose logging
   * @param {boolean} options.colorEnabled - Enable colored output
   * @param {number} options.timeoutMs - API request timeout in milliseconds
   */
  constructor(options = {}) {
    this.siteRegistry = new SiteRegistry();
    this.apiClient = new ApiClient({
      timeoutMs: options.timeoutMs || 10000,
      verbose: options.verbose || false
    });
    this.formatter = new OutputFormatter({
      colorEnabled: options.colorEnabled !== false
    });
  }

  /**
   * Searches for discs by phone number across specified sites
   * @param {string} phoneDigits - Last 4 digits of phone number
   * @param {string|null} specificSiteKey - Optional specific site to search
   * @returns {Promise<Disc[]>} Array of matching discs
   * @throws {Error} If phone number format is invalid
   */
  async searchByPhone(phoneDigits, specificSiteKey = null) {
    this._validatePhoneDigits(phoneDigits);
    
    const allDiscs = await this.getAllDiscs(specificSiteKey);
    
    return allDiscs.filter(disc => disc.matchesPhone(phoneDigits));
  }

  /**
   * Retrieves all discs from specified sites
   * @param {string|null} specificSiteKey - Optional specific site to query
   * @returns {Promise<Disc[]>} Array of all discs
   * @throws {Error} If site key is invalid
   */
  async getAllDiscs(specificSiteKey = null) {
    const sitesToQuery = this._resolveSitesToQuery(specificSiteKey);
    
    return await this.apiClient.fetchMultipleSites(sitesToQuery);
  }

  /**
   * Displays search results in the specified format
   * @param {Disc[]} discs - Array of discs to display
   * @param {string} format - Output format: 'table', 'csv', or 'json'
   */
  displayResults(discs, format = 'table') {
    this.formatter.displayResults(discs, format);
  }

  /**
   * Displays a list of all supported sites
   */
  listSites() {
    const sites = this.siteRegistry.getAllSites();
    this.formatter.displaySitesList(sites);
  }

  /**
   * Gets information about a specific site
   * @param {string} siteKey - The site key to look up
   * @returns {DiscSite|undefined} The site if found
   */
  getSiteInfo(siteKey) {
    return this.siteRegistry.getSite(siteKey);
  }

  /**
   * Gets all supported site keys
   * @returns {string[]} Array of site keys
   */
  getSupportedSiteKeys() {
    return this.siteRegistry.getAllSiteKeys();
  }

  /**
   * Validates phone number format
   * @param {string} phoneDigits - Phone digits to validate
   * @throws {Error} If format is invalid
   * @private
   */
  _validatePhoneDigits(phoneDigits) {
    if (!phoneDigits || typeof phoneDigits !== 'string') {
      throw new Error('Phone number must be provided as a string');
    }

    if (phoneDigits.length !== 4) {
      throw new Error('Phone number must be exactly 4 digits');
    }

    if (!/^\d{4}$/.test(phoneDigits)) {
      throw new Error('Phone number must contain only digits');
    }
  }

  /**
   * Resolves which sites to query based on input
   * @param {string|null} specificSiteKey - Optional specific site key
   * @returns {DiscSite[]} Array of sites to query
   * @throws {Error} If specific site key is invalid
   * @private
   */
  _resolveSitesToQuery(specificSiteKey) {
    if (specificSiteKey) {
      const site = this.siteRegistry.getSite(specificSiteKey);
      if (!site) {
        const validKeys = this.siteRegistry.getAllSiteKeys().join(', ');
        throw new Error(`Invalid site key: ${specificSiteKey}. Valid keys: ${validKeys}`);
      }
      return [site];
    }

    return this.siteRegistry.getAllSites();
  }
}
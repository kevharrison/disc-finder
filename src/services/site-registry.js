import { DiscSite } from '../models/disc-site.js';

/**
 * Registry for all supported disc golf sites
 * Provides centralized site configuration management
 */
export class SiteRegistry {
  constructor() {
    this._sites = new Map();
    this._initializeDefaultSites();
  }

  /**
   * Initializes the registry with default supported sites
   * @private
   */
  _initializeDefaultSites() {
    const defaultSites = [
      new DiscSite(
        'birdcage',
        'Birdcage Disc Golf',
        'https://discdefender.com/api/disc/220',
        'Birdcage Disc Golf, 170 Mountain Way Drive, #104, Orem UT, 84058'
      ),
      new DiscSite(
        'another-round',
        'Another Round Disc Golf',
        'https://discdefender.com/api/disc/221',
        'Another Round Disc Golf'
      ),
      new DiscSite(
        'dragonfly',
        'Dragonfly Disc Golf',
        'https://discdefender.com/api/disc/222',
        'Dragonfly Disc Golf'
      )
    ];

    defaultSites.forEach(site => {
      if (site.isValid()) {
        this._sites.set(site.key, site);
      }
    });
  }

  /**
   * Gets a site by its key
   * @param {string} siteKey - The site identifier
   * @returns {DiscSite|undefined} The site if found
   */
  getSite(siteKey) {
    return this._sites.get(siteKey);
  }

  /**
   * Gets all registered sites
   * @returns {DiscSite[]} Array of all sites
   */
  getAllSites() {
    return Array.from(this._sites.values());
  }

  /**
   * Gets all site keys
   * @returns {string[]} Array of site keys
   */
  getAllSiteKeys() {
    return Array.from(this._sites.keys());
  }

  /**
   * Checks if a site key is valid
   * @param {string} siteKey - The site key to validate
   * @returns {boolean} True if site exists
   */
  isValidSiteKey(siteKey) {
    return this._sites.has(siteKey);
  }

  /**
   * Adds a new site to the registry
   * @param {DiscSite} site - The site to add
   * @throws {Error} If site is invalid or already exists
   */
  addSite(site) {
    if (!(site instanceof DiscSite)) {
      throw new Error('Site must be an instance of DiscSite');
    }

    if (!site.isValid()) {
      throw new Error('Site configuration is invalid');
    }

    if (this._sites.has(site.key)) {
      throw new Error(`Site with key '${site.key}' already exists`);
    }

    this._sites.set(site.key, site);
  }

  /**
   * Gets the count of registered sites
   * @returns {number} Number of registered sites
   */
  getCount() {
    return this._sites.size;
  }
}
import fetch from 'node-fetch';
import chalk from 'chalk';
import { Disc } from '../models/disc.js';

/**
 * HTTP client for fetching disc data from DiscDefender APIs
 * Handles all network communication and error handling
 */
export class ApiClient {
  /**
   * Creates a new ApiClient instance
   * @param {Object} options - Configuration options
   * @param {number} options.timeoutMs - Request timeout in milliseconds
   * @param {boolean} options.verbose - Whether to show verbose logging
   */
  constructor(options = {}) {
    this.timeoutMs = options.timeoutMs || 10000;
    this.verbose = options.verbose || false;
  }

  /**
   * Fetches disc data from a specific site
   * @param {DiscSite} site - The site to fetch data from
   * @returns {Promise<Disc[]>} Array of disc objects
   */
  async fetchSiteData(site) {
    if (this.verbose) {
      console.log(chalk.gray(`Fetching data from ${site.name}...`));
    }

    try {
      const response = await this._makeRequest(site);
      
      if (!response.ok) {
        return this._handleNonOkResponse(response, site);
      }

      const rawData = await response.json();
      return this._transformRawDataToDiscs(rawData, site);

    } catch (error) {
      return this._handleFetchError(error, site);
    }
  }

  /**
   * Makes the actual HTTP request to the site
   * @param {DiscSite} site - The site to make request to
   * @returns {Promise<Response>} The fetch response
   * @private
   */
  async _makeRequest(site) {
    const requestOptions = {
      headers: this._getRequestHeaders(site),
      signal: this._getAbortSignal()
    };

    return await fetch(site.apiUrl, requestOptions);
  }

  /**
   * Gets standard request headers for API calls
   * @param {DiscSite} site - The site being requested
   * @returns {Object} Headers object
   * @private
   */
  _getRequestHeaders(site) {
    return {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept': 'application/json, text/plain, */*',
      'Accept-Language': 'en-US,en;q=0.9',
      'Referer': site.getReferrerUrl()
    };
  }

  /**
   * Gets an abort signal for request timeout
   * @returns {AbortSignal} Abort signal that fires after timeout
   * @private
   */
  _getAbortSignal() {
    const controller = new AbortController();
    setTimeout(() => controller.abort(), this.timeoutMs);
    return controller.signal;
  }

  /**
   * Handles non-OK HTTP responses
   * @param {Response} response - The HTTP response
   * @param {DiscSite} site - The site that was requested
   * @returns {Disc[]} Empty array for handled errors
   * @private
   */
  _handleNonOkResponse(response, site) {
    if (response.status === 404) {
      if (this.verbose) {
        console.log(chalk.yellow(`No data available for ${site.name}`));
      }
      return [];
    }
    
    throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  }

  /**
   * Transforms raw API data into Disc objects
   * @param {Object[]} rawData - Raw data from API
   * @param {DiscSite} site - The site the data came from
   * @returns {Disc[]} Array of Disc objects
   * @private
   */
  _transformRawDataToDiscs(rawData, site) {
    if (!Array.isArray(rawData)) {
      console.warn(chalk.yellow(`Unexpected data format from ${site.name}`));
      return [];
    }

    return rawData.map(discData => 
      new Disc(discData, site.name, site.key, site.address)
    );
  }

  /**
   * Handles fetch errors (network errors, timeouts, etc.)
   * @param {Error} error - The error that occurred
   * @param {DiscSite} site - The site that was being requested
   * @returns {Disc[]} Empty array for handled errors
   * @private
   */
  _handleFetchError(error, site) {
    const errorMessage = error.name === 'AbortError' 
      ? 'Request timed out' 
      : error.message;
      
    if (this.verbose) {
      console.log(chalk.yellow(`Could not fetch data from ${site.name}: ${errorMessage}`));
    }
    
    return [];
  }

  /**
   * Fetches data from multiple sites concurrently
   * @param {DiscSite[]} sites - Array of sites to fetch from
   * @returns {Promise<Disc[]>} Combined array of all discs
   */
  async fetchMultipleSites(sites) {
    const fetchPromises = sites.map(site => this.fetchSiteData(site));
    const results = await Promise.all(fetchPromises);
    
    return results.flat();
  }
}
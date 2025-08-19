import chalk from 'chalk';

/**
 * Handles formatting and display of disc search results
 * Supports multiple output formats: table, CSV, and JSON
 */
export class OutputFormatter {
  /**
   * Creates a new OutputFormatter instance
   * @param {Object} options - Formatting options
   * @param {boolean} options.colorEnabled - Whether to use colors in output
   */
  constructor(options = {}) {
    this.colorEnabled = options.colorEnabled !== false;
  }

  /**
   * Formats and displays results in the specified format
   * @param {Disc[]} discs - Array of disc objects to display
   * @param {string} format - Output format: 'table', 'csv', or 'json'
   */
  displayResults(discs, format = 'table') {
    if (discs.length === 0) {
      this._displayNoResults();
      return;
    }

    switch (format.toLowerCase()) {
      case 'json':
        this._displayAsJson(discs);
        break;
      case 'csv':
        this._displayAsCsv(discs);
        break;
      case 'table':
      default:
        this._displayAsTable(discs);
        break;
    }
  }

  /**
   * Displays a "no results found" message
   * @private
   */
  _displayNoResults() {
    const message = this.colorEnabled 
      ? chalk.yellow('No results found.')
      : 'No results found.';
    console.log(message);
  }

  /**
   * Displays results as a formatted table
   * @param {Disc[]} discs - Array of discs to display
   * @private
   */
  _displayAsTable(discs) {
    const header = this.colorEnabled
      ? chalk.green(`\n🎯 Found ${discs.length} disc(s):\n`)
      : `\nFound ${discs.length} disc(s):\n`;
    
    console.log(header);

    discs.forEach((disc, index) => {
      this._displaySingleDiscInTable(disc, index);
    });
  }

  /**
   * Displays a single disc in table format
   * @param {Disc} disc - The disc to display
   * @param {number} index - Index of the disc in the results
   * @private
   */
  _displaySingleDiscInTable(disc, index) {
    const discNumber = this._formatLabel(`📀 Disc ${index + 1}:`, 'blue');
    const name = this._formatValue(disc.getOwnerName());
    const phone = this._formatValue(disc.phone || 'N/A');
    const discInfo = this._formatValue(disc.getDiscDescription());
    const plastic = this._formatValue(disc.plastic || 'Unknown');
    const smsStatus = this._formatSmsStatus(disc);
    const days = this._formatValue(`${disc.daysLeftToPickup || 'N/A'} days`);
    const location = this._formatSecondary(disc.siteName);
    const address = this._formatSecondary(disc.address);

    console.log(discNumber);
    console.log(`  Name: ${name}`);
    console.log(`  Phone: ${phone}`);
    console.log(`  Disc: ${discInfo}`);
    console.log(`  Plastic: ${plastic}`);
    console.log(`  SMS Status: ${smsStatus}`);
    console.log(`  Days to pickup: ${days}`);
    console.log(`  Location: ${location}`);
    console.log(`  Address: ${address}`);
    console.log('');
  }

  /**
   * Formats SMS status with appropriate colors and icons
   * @param {Disc} disc - The disc to get status for
   * @returns {string} Formatted SMS status
   * @private
   */
  _formatSmsStatus(disc) {
    if (!this.colorEnabled) {
      return disc.isSmsDelivered() ? 'Delivered' : 'Undelivered';
    }

    return disc.isSmsDelivered() 
      ? chalk.green('✓ Delivered') 
      : chalk.red('✗ Undelivered');
  }

  /**
   * Displays results as CSV format
   * @param {Disc[]} discs - Array of discs to display
   * @private
   */
  _displayAsCsv(discs) {
    const headers = [
      'Site', 'Name', 'Phone', 'Brand', 'Model', 
      'Color', 'Plastic', 'SMS Status', 'Days Left', 'Address'
    ];
    
    console.log(headers.join(','));
    
    discs.forEach(disc => {
      const row = this._discToCsvRow(disc);
      console.log(row);
    });
  }

  /**
   * Converts a disc to a CSV row
   * @param {Disc} disc - The disc to convert
   * @returns {string} CSV-formatted row
   * @private
   */
  _discToCsvRow(disc) {
    const plainObject = disc.toPlainObject();
    const values = [
      plainObject.site,
      plainObject.name,
      plainObject.phone,
      plainObject.brand,
      plainObject.model,
      plainObject.color,
      plainObject.plastic,
      plainObject.smsStatus,
      plainObject.daysLeft,
      plainObject.address
    ];

    return values.map(value => `"${value || ''}"`).join(',');
  }

  /**
   * Displays results as JSON format
   * @param {Disc[]} discs - Array of discs to display
   * @private
   */
  _displayAsJson(discs) {
    const plainObjects = discs.map(disc => disc.toPlainObject());
    console.log(JSON.stringify(plainObjects, null, 2));
  }

  /**
   * Formats a label with optional color
   * @param {string} text - Text to format
   * @param {string} color - Color name for chalk
   * @returns {string} Formatted text
   * @private
   */
  _formatLabel(text, color) {
    return this.colorEnabled && chalk[color] ? chalk[color](text) : text;
  }

  /**
   * Formats a primary value with white color
   * @param {string} text - Text to format
   * @returns {string} Formatted text
   * @private
   */
  _formatValue(text) {
    return this.colorEnabled ? chalk.white(text) : text;
  }

  /**
   * Formats secondary text with gray color
   * @param {string} text - Text to format
   * @returns {string} Formatted text
   * @private
   */
  _formatSecondary(text) {
    return this.colorEnabled ? chalk.gray(text) : text;
  }

  /**
   * Displays information about supported sites
   * @param {DiscSite[]} sites - Array of sites to display
   */
  displaySitesList(sites) {
    const header = this._formatLabel('🏌️ Supported Disc Golf Sites:\n', 'blue');
    console.log(header);
    
    sites.forEach(site => {
      const bullet = this.colorEnabled ? chalk.green('●') : '•';
      const siteName = this._formatValue(site.name);
      const siteKey = this._formatSecondary(site.key);
      const address = this._formatSecondary(site.address);
      
      console.log(`${bullet} ${siteName} (${siteKey})`);
      console.log(`  ${address}\n`);
    });
    
    this._displayUsageExamples();
  }

  /**
   * Displays usage examples
   * @private
   */
  _displayUsageExamples() {
    const header = this._formatLabel('Usage examples:', 'yellow');
    console.log(header);
    console.log('  disc-finder search 1234                    # Search all sites');
    console.log('  disc-finder search 1234 --site birdcage    # Search specific site');
    console.log('  disc-finder list --site birdcage           # List all from specific site');
  }
}
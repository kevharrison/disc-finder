/**
 * Represents a lost disc with all its properties
 */
export class Disc {
  /**
   * Creates a new Disc instance from API data
   * @param {Object} rawData - Raw data from the API
   * @param {string} siteName - Name of the site where disc was found
   * @param {string} siteKey - Key identifier of the site
   * @param {string} address - Address of the site
   */
  constructor(rawData, siteName, siteKey, address) {
    // Basic disc information
    this.id = rawData.id;
    this.firstName = rawData.firstName || '';
    this.lastName = rawData.lastName || '';
    this.phone = rawData.phone || '';
    this.pdga = rawData.pdga || '';
    
    // Disc specifications
    this.brand = rawData.brand || '';
    this.model = rawData.model || '';
    this.color = rawData.color || '';
    this.plastic = rawData.plastic || '';
    
    // Status and timing
    this.smsStatus = rawData.smsStatus || '';
    this.daysLeftToPickup = rawData.daysLeftToPickup;
    this.createdAt = rawData.createdAt;
    this.updatedAt = rawData.updatedAt;
    
    // Location information
    this.siteName = siteName;
    this.siteKey = siteKey;
    this.address = address;
    this.binLocation = rawData.binLocation || '';
    this.notes = rawData.notes || '';
  }

  /**
   * Gets the full name of the disc owner
   * @returns {string} Formatted full name
   */
  getOwnerName() {
    return `${this.firstName} ${this.lastName}`.trim() || 'Unknown';
  }

  /**
   * Gets a formatted disc description
   * @returns {string} Brand Model (Color) format
   */
  getDiscDescription() {
    const brand = this.brand || 'Unknown Brand';
    const model = this.model || 'Unknown Model';
    const color = this.color || 'Unknown Color';
    return `${brand} ${model} (${color})`;
  }

  /**
   * Checks if SMS was successfully delivered
   * @returns {boolean} True if SMS was delivered
   */
  isSmsDelivered() {
    return this.smsStatus === 'delivered';
  }

  /**
   * Gets the last 4 digits of the phone number
   * @returns {string} Last 4 digits or empty string
   */
  getPhoneLast4() {
    return this.phone ? this.phone.slice(-4) : '';
  }

  /**
   * Checks if the disc matches the given phone digits
   * @param {string} phoneDigits - 4-digit phone number to match
   * @returns {boolean} True if phone matches
   */
  matchesPhone(phoneDigits) {
    return this.getPhoneLast4() === phoneDigits;
  }

  /**
   * Converts disc to a plain object for export
   * @returns {Object} Plain object representation
   */
  toPlainObject() {
    return {
      site: this.siteName,
      name: this.getOwnerName(),
      phone: this.phone,
      brand: this.brand,
      model: this.model,
      color: this.color,
      plastic: this.plastic,
      smsStatus: this.smsStatus,
      daysLeft: this.daysLeftToPickup,
      address: this.address,
      binLocation: this.binLocation,
      notes: this.notes
    };
  }
}
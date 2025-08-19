# Disc Finder CLI

A professional command-line tool to find lost disc golf discs across multiple DiscDefender-powered sites.

## Features

- 🔍 **Smart Search**: Find discs by last 4 digits of phone number
- 🏌️ **Multi-Site Support**: Query multiple disc golf sites simultaneously
- 📊 **Flexible Output**: Table, CSV, and JSON formats
- 🎨 **Rich Interface**: Colorized, user-friendly output with progress indicators
- 📱 **SMS Tracking**: Real-time SMS delivery status monitoring
- ⚡ **Fast & Reliable**: Concurrent API calls with proper error handling
- 🛠️ **Robust Architecture**: Clean, maintainable code following best practices

## Installation

```bash
npm install
chmod +x cli.js
```

## Quick Start

```bash
# Find your discs (replace 1234 with your last 4 phone digits)
node cli.js search 1234

# View all available sites
node cli.js sites

# Get help
node cli.js --help
```

## Commands

### Search for Your Discs
```bash
# Search all sites
node cli.js search 1234

# Search specific site only
node cli.js search 1234 --site birdcage

# Get results as CSV
node cli.js search 1234 --output csv

# Verbose mode with detailed progress
node cli.js search 1234 --verbose
```

### List All Discs
```bash
# List all discs from all sites
node cli.js list

# List from specific site
node cli.js list --site birdcage

# Show only undelivered SMS notifications
node cli.js list --undelivered

# Export to CSV file
node cli.js list --output csv > all_discs.csv
```

### View Supported Sites
```bash
node cli.js sites
```

## Supported Sites

| Site | Key | Status |
|------|-----|--------|
| **Birdcage Disc Golf** | `birdcage` | ✅ Active |
| **Another Round Disc Golf** | `another-round` | 🔄 Pending |
| **Dragonfly Disc Golf** | `dragonfly` | 🔄 Pending |

## Output Formats

- **`table`** (default) - Colorized table with emojis and status indicators
- **`csv`** - Comma-separated values for spreadsheet import
- **`json`** - Structured JSON for programmatic use

## Project Structure

```
disc-finder/
├── cli.js                          # Main CLI entry point
├── src/
│   ├── disc-finder.js              # Core service orchestrator
│   ├── models/
│   │   ├── disc.js                 # Disc data model
│   │   └── disc-site.js            # Site configuration model
│   ├── services/
│   │   ├── api-client.js           # HTTP client for API calls
│   │   └── site-registry.js        # Site configuration registry
│   └── formatters/
│       └── output-formatter.js     # Result display formatting
├── package.json
└── README.md
```

## Architecture Highlights

### Clean Code Principles
- **Single Responsibility**: Each class has one clear purpose
- **Dependency Injection**: Configurable components for testing
- **Error Handling**: Comprehensive validation and error messages
- **Documentation**: Full JSDoc comments throughout

### Design Patterns
- **Service Layer**: Separation between CLI, business logic, and data access
- **Model Objects**: Rich domain models with behavior
- **Strategy Pattern**: Pluggable output formatters
- **Registry Pattern**: Centralized site configuration

### Code Quality
- **Readable Names**: Self-documenting method and variable names
- **Short Methods**: Functions focused on single tasks  
- **Consistent Style**: Uniform formatting and conventions
- **Type Safety**: JSDoc annotations for better IDE support

## Examples

```bash
# Find discs for Kevin (phone ending in 6292)
node cli.js search 6292

# Export all Birdcage discs to CSV
node cli.js list --site birdcage --output csv > birdcage_discs.csv

# Check for any undelivered SMS notifications
node cli.js list --undelivered

# Get JSON data for programmatic processing
node cli.js search 1234 --output json | jq '.[0].name'
```

## Development

### Adding New Sites
1. Add site configuration in `SiteRegistry._initializeDefaultSites()`
2. Follow the existing pattern with proper error handling
3. Test with both valid and invalid API endpoints

### Extending Output Formats
1. Add new format case in `OutputFormatter.displayResults()`
2. Implement private method following naming convention
3. Update help text and documentation

The tool uses live DiscDefender APIs and gracefully handles network errors, timeouts, and missing data.
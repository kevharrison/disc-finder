#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import { DiscFinder } from './src/disc-finder.js';

const program = new Command();

program
  .name('disc-finder')
  .description('CLI tool to find lost discs across multiple disc golf sites')
  .version('1.0.0');

program
  .command('search')
  .description('Search for discs by last 4 digits of phone number')
  .argument('<phone>', 'Last 4 digits of phone number')
  .option('-s, --site <site>', 'Specific site to search (run "disc-finder sites" to see options)')
  .option('-o, --output <format>', 'Output format (table, csv, json)', 'table')
  .option('-v, --verbose', 'Show detailed progress information')
  .action(async (phone, options) => {
    try {
      const finder = new DiscFinder({ verbose: options.verbose });
      
      if (!options.verbose) {
        console.log(chalk.blue(`🔍 Searching for discs with phone ending in ${phone}...`));
      }
      
      const results = await finder.searchByPhone(phone, options.site);
      
      if (results.length === 0) {
        console.log(chalk.yellow('No discs found with that phone number.'));
        return;
      }
      
      finder.displayResults(results, options.output);
    } catch (error) {
      console.error(chalk.red('Error:', error.message));
      if (error.message.includes('Invalid site key')) {
        console.log(chalk.gray('Run "disc-finder sites" to see available sites.'));
      }
      process.exit(1);
    }
  });

program
  .command('list')
  .description('List all available discs from all sites')
  .option('-s, --site <site>', 'Specific site to list (run "disc-finder sites" to see options)')
  .option('-o, --output <format>', 'Output format (table, csv, json)', 'table')
  .option('--undelivered', 'Show only undelivered SMS notifications')
  .option('-v, --verbose', 'Show detailed progress information')
  .action(async (options) => {
    try {
      const finder = new DiscFinder({ verbose: options.verbose });
      
      if (!options.verbose) {
        console.log(chalk.blue('📀 Fetching all disc data...'));
      }
      
      const results = await finder.getAllDiscs(options.site);
      
      let filteredResults = results;
      if (options.undelivered) {
        filteredResults = results.filter(disc => !disc.isSmsDelivered());
        console.log(chalk.yellow(`Showing ${filteredResults.length} undelivered discs`));
      }
      
      finder.displayResults(filteredResults, options.output);
    } catch (error) {
      console.error(chalk.red('Error:', error.message));
      if (error.message.includes('Invalid site key')) {
        console.log(chalk.gray('Run "disc-finder sites" to see available sites.'));
      }
      process.exit(1);
    }
  });

program
  .command('sites')
  .description('List all supported disc golf sites')
  .action(() => {
    try {
      const finder = new DiscFinder();
      finder.listSites();
    } catch (error) {
      console.error(chalk.red('Error:', error.message));
      process.exit(1);
    }
  });

program.parse();
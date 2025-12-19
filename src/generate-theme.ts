/**
 * Theme Generation Script
 * Generates the complete Blogger theme XML file
 */

import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  generateCompleteThemeXml,
  validateThemeStructure,
  hasRequiredVariables,
  hasRequiredSections,
} from './theme/assembler.js';

// Get the directory of the current module
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Output directory
const distDir = join(__dirname, '..', 'dist');
const outputPath = join(distDir, 'scholardeck-theme.xml');

// Ensure dist directory exists
if (!existsSync(distDir)) {
  mkdirSync(distDir, { recursive: true });
}

console.log('Generating ScholarDeck Blogger Theme...\n');

// Generate the theme XML
const themeXml = generateCompleteThemeXml();

// Validate the theme
console.log('Validating theme structure...');
const validation = validateThemeStructure(themeXml);

if (!validation.valid) {
  console.error('Theme validation failed:');
  validation.errors.forEach(error => console.error(`  - ${error}`));
  process.exit(1);
}

console.log('✓ Theme structure is valid');

// Check required variables
if (hasRequiredVariables(themeXml)) {
  console.log('✓ All required theme variables present');
} else {
  console.warn('⚠ Some theme variables may be missing');
}

// Check required sections
if (hasRequiredSections(themeXml)) {
  console.log('✓ All required b:section elements present');
} else {
  console.warn('⚠ Some b:section elements may be missing');
}

// Write the theme file
// Ensure no BOM or whitespace at the start (fixes "Content is not allowed in prolog")
// Use Buffer to write exact bytes
const cleanXml = themeXml.trim().replace(/^\uFEFF/, '');
const buffer = Buffer.from(cleanXml, 'utf8');
writeFileSync(outputPath, buffer);

console.log(`\n✓ Theme generated successfully!`);
console.log(`  Output: ${outputPath}`);
console.log(`  Size: ${(themeXml.length / 1024).toFixed(2)} KB`);

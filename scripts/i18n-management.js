#!/usr/bin/env node

/**
 * Script per la gestione delle traduzioni
 * Usare con: npm run i18n:[comando]
 *
 * Comandi disponibili:
 * - validate: Controlla che tutte le chiavi siano presenti in tutte le lingue
 * - missing: Mostra le chiavi mancanti per lingua
 * - generate: Genera template per nuove lingue
 */

const fs = require('fs');
const path = require('path');

const MESSAGES_DIR = path.join(__dirname, '../src/messages');
const I18N_DIR = path.join(__dirname, '../src/i18n');

/**
 * Legge dinamicamente i locales dal file lang.ts
 */
function getLocales() {
  try {
    const langFilePath = path.join(I18N_DIR, 'lang.ts');
    const content = fs.readFileSync(langFilePath, 'utf8');
    const match = content.match(/export const locales = \[(.*?)\]/s);
    if (match) {
      return match[1]
        .split(',')
        .map((locale) => locale.trim().replace(/['"]/g, ''))
        .filter((locale) => locale);
    }
  } catch (error) {
    console.warn('⚠️  Could not read locales from lang.ts, using defaults');
  }
  return ['en', 'it', 'es', 'de']; // fallback
}

/**
 * Legge dinamicamente i moduli dal file module.ts
 */
function getModules() {
  try {
    const moduleFilePath = path.join(I18N_DIR, 'module.ts');
    const content = fs.readFileSync(moduleFilePath, 'utf8');
    const match = content.match(/export const modules = \[(.*?)\]/s);
    if (match) {
      return match[1]
        .split(',')
        .map((module) => module.trim().replace(/['"]/g, ''))
        .filter((module) => module);
    }
  } catch (error) {
    console.warn('⚠️  Could not read modules from module.ts, using defaults');
  }
  return ['home']; // fallback
}

const LOCALES = getLocales();
const MODULES = getModules();

/**
 * Legge ricorsivamente tutte le chiavi da un oggetto JSON
 */
function getAllKeys(obj, prefix = '') {
  const keys = [];
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const currentKey = prefix ? `${prefix}.${key}` : key;
      if (
        typeof obj[key] === 'object' &&
        obj[key] !== null &&
        !Array.isArray(obj[key])
      ) {
        keys.push(...getAllKeys(obj[key], currentKey));
      } else {
        keys.push(currentKey);
      }
    }
  }
  return keys;
}

/**
 * Carica tutte le traduzioni per una lingua
 */
function loadTranslationsForLocale(locale) {
  const translations = {};
  for (const module of MODULES) {
    const filePath = path.join(MESSAGES_DIR, locale, `${module}.json`);
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      translations[module] = JSON.parse(content);
    } catch (error) {
      console.warn(`⚠️  Missing module: ${locale}/${module}.json`);
      translations[module] = {};
    }
  }
  return translations;
}

/**
 * Valida che tutte le chiavi siano presenti in tutte le lingue
 */
function validateTranslations() {
  console.log('🔍 Validating translations...\n');

  // Carica tutte le traduzioni
  const allTranslations = {};
  for (const locale of LOCALES) {
    allTranslations[locale] = loadTranslationsForLocale(locale);
  }

  // Usa l'inglese come riferimento
  const baseTranslations = allTranslations.en;
  const baseKeys = {};

  // Ottieni tutte le chiavi per ogni modulo
  for (const module of MODULES) {
    baseKeys[module] = getAllKeys(baseTranslations[module] || {});
  }

  let hasErrors = false;

  // Controlla ogni lingua
  for (const locale of LOCALES) {
    if (locale === 'en') continue;

    console.log(`📋 Checking ${locale}:`);

    for (const module of MODULES) {
      const currentKeys = getAllKeys(allTranslations[locale][module] || {});
      const missingKeys = baseKeys[module].filter(
        (key) => !currentKeys.includes(key)
      );
      const extraKeys = currentKeys.filter(
        (key) => !baseKeys[module].includes(key)
      );

      if (missingKeys.length > 0) {
        console.log(`  ❌ ${module}: Missing ${missingKeys.length} keys`);
        missingKeys.forEach((key) => console.log(`     - ${key}`));
        hasErrors = true;
      }

      if (extraKeys.length > 0) {
        console.log(`  ⚠️  ${module}: Extra ${extraKeys.length} keys`);
        extraKeys.forEach((key) => console.log(`     + ${key}`));
      }

      if (missingKeys.length === 0 && extraKeys.length === 0) {
        console.log(`  ✅ ${module}: OK`);
      }
    }
    console.log('');
  }

  if (hasErrors) {
    console.log('❌ Validation failed. Please fix missing translations.');
    process.exit(1);
  } else {
    console.log('✅ All translations are valid!');
  }
}

/**
 * Genera template per una nuova lingua
 */
function generateTemplateForLocale(locale) {
  console.log(`🏗️  Generating template for ${locale}...`);

  const localeDir = path.join(MESSAGES_DIR, locale);

  // Crea la directory se non esiste
  if (!fs.existsSync(localeDir)) {
    fs.mkdirSync(localeDir, { recursive: true });
  }

  // Carica le traduzioni inglesi come base
  const baseTranslations = loadTranslationsForLocale('en');

  for (const module of MODULES) {
    const filePath = path.join(localeDir, `${module}.json`);

    if (!fs.existsSync(filePath)) {
      // Crea un template con le chiavi inglesi ma valori da tradurre
      const template = JSON.stringify(baseTranslations[module], null, 2);
      const templateWithPlaceholders = template.replace(
        /"([^"]+)":\s*"([^"]+)"/g,
        `"$1": "[TODO: Translate] $2"`
      );

      fs.writeFileSync(filePath, templateWithPlaceholders);
      console.log(`  ✅ Created ${locale}/${module}.json`);
    } else {
      console.log(`  ⏭️  ${locale}/${module}.json already exists`);
    }
  }
}

/**
 * Genera template per tutte le lingue
 */
function generateAllTemplates() {
  console.log('🏗️  Generating templates for all languages...\n');

  for (const locale of LOCALES) {
    if (locale === 'en') continue; // Skip English as it's the base
    generateTemplateForLocale(locale);
    console.log('');
  }

  console.log('✅ All templates generated!');
}

// Main function
function main() {
  const command = process.argv[2];

  switch (command) {
    case 'validate':
      validateTranslations();
      break;

    case 'missing':
      // Implementa logica per mostrare solo chiavi mancanti
      console.log('🔍 Checking for missing translations...');
      validateTranslations();
      break;

    case 'generate':
      const locale = process.argv[3];
      if (!locale) {
        console.error(
          '❌ Please specify a locale: npm run i18n:generate <locale>'
        );
        process.exit(1);
      }
      generateTemplateForLocale(locale);
      break;

    case 'generate-all':
      generateAllTemplates();
      break;

    default:
      console.log(`
🌐 i18n Management Tool

Available commands:
  validate      - Check that all keys exist in all languages
  missing       - Show missing translation keys  
  generate <locale> - Generate template files for a new language
  generate-all  - Generate template files for all languages

Examples:
  npm run i18n:validate
  npm run i18n:generate fr
  npm run i18n:generate-all
      `);
  }
}

main();

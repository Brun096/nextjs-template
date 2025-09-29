#!/usr/bin/env node

/**
 * Script di inizializzazione per nuovi progetti
 * Configura rapidamente un nuovo progetto con next-intl
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function prompt(question) {
  return new Promise((resolve) => {
    rl.question(question, resolve);
  });
}

async function initProject() {
  console.log('🚀 Inizializzazione Template Next.js con next-intl\n');

  // Chiedi il nome del progetto
  const projectName = await prompt('📝 Nome del progetto: ');

  // Chiedi le lingue da supportare
  const languages = await prompt(
    '🌐 Lingue da supportare (separate da virgola, es: en,it,es): '
  );
  const locales = languages
    .split(',')
    .map((lang) => lang.trim())
    .filter((lang) => lang);

  // Chiedi i moduli iniziali
  const modules = await prompt(
    '📋 Moduli di traduzione iniziali (separate da virgola, es: home,common,navigation): '
  );
  const moduleList = modules
    .split(',')
    .map((mod) => mod.trim())
    .filter((mod) => mod);

  console.log('\n🔧 Configurazione del progetto...');

  // Aggiorna package.json
  updatePackageJson(projectName);

  // Aggiorna configurazione i18n
  updateI18nConfig(locales, moduleList);

  // Crea struttura delle traduzioni
  await createTranslationStructure(locales, moduleList);

  console.log('\n✅ Progetto inizializzato con successo!');
  console.log('\n📖 Prossimi passi:');
  console.log('1. npm install');
  console.log('2. npm run dev');
  console.log('3. Modifica le traduzioni in src/messages/');
  console.log('4. Esegui npm run i18n:validate per controllare le traduzioni');

  rl.close();
}

function updatePackageJson(projectName) {
  const packageJsonPath = path.join(__dirname, '../package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  packageJson.name = projectName;
  packageJson.version = '1.0.0';

  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
  console.log('  ✅ package.json aggiornato');
}

function updateI18nConfig(locales, modules) {
  // Aggiorna lang.ts
  const langPath = path.join(__dirname, '../src/i18n/lang.ts');
  const langContent = `export const locales = [${locales
    .map((l) => `'${l}'`)
    .join(', ')}];
export const defaultLocale = '${locales[0]}';

export const langs = [
${locales
  .map((locale) => {
    const names = {
      en: 'English',
      it: 'Italiano',
      es: 'Español',
      de: 'Deutsch',
      fr: 'Français',
      pt: 'Português',
      ru: 'Русский',
      ja: '日本語',
      ko: '한국어',
      zh: '中文',
    };
    return `  { code: '${locale}', name: '${
      names[locale] || locale.toUpperCase()
    }' }`;
  })
  .join(',\n')}
];
export type Lang = (typeof langs)[number]['code'];
`;

  fs.writeFileSync(langPath, langContent);
  console.log('  ✅ lang.ts aggiornato');

  // Aggiorna module.ts
  const modulePath = path.join(__dirname, '../src/i18n/module.ts');
  const moduleContent = `export const modules = [${modules
    .map((m) => `'${m}'`)
    .join(', ')}];
`;

  fs.writeFileSync(modulePath, moduleContent);
  console.log('  ✅ module.ts aggiornato');
}

async function createTranslationStructure(locales, modules) {
  const messagesDir = path.join(__dirname, '../src/messages');

  // Crea le cartelle per ogni lingua
  for (const locale of locales) {
    const localeDir = path.join(messagesDir, locale);
    if (!fs.existsSync(localeDir)) {
      fs.mkdirSync(localeDir, { recursive: true });
    }

    // Crea i file per ogni modulo
    for (const module of modules) {
      const filePath = path.join(localeDir, `${module}.json`);
      if (!fs.existsSync(filePath)) {
        // Template base per ogni modulo
        let template = {};

        if (module === 'home') {
          template = {
            title:
              locale === 'en'
                ? 'Welcome to Next.js!'
                : `[TODO: Translate] Welcome to Next.js!`,
            description:
              locale === 'en'
                ? 'This is your new project'
                : `[TODO: Translate] This is your new project`,
          };
        } else if (module === 'common') {
          template = {
            buttons: {
              submit: locale === 'en' ? 'Submit' : `[TODO: Translate] Submit`,
              cancel: locale === 'en' ? 'Cancel' : `[TODO: Translate] Cancel`,
              save: locale === 'en' ? 'Save' : `[TODO: Translate] Save`,
            },
            messages: {
              loading:
                locale === 'en' ? 'Loading...' : `[TODO: Translate] Loading...`,
              error:
                locale === 'en'
                  ? 'An error occurred'
                  : `[TODO: Translate] An error occurred`,
              success:
                locale === 'en' ? 'Success!' : `[TODO: Translate] Success!`,
            },
          };
        } else if (module === 'navigation') {
          template = {
            menu: {
              home: locale === 'en' ? 'Home' : `[TODO: Translate] Home`,
              about: locale === 'en' ? 'About' : `[TODO: Translate] About`,
              contact:
                locale === 'en' ? 'Contact' : `[TODO: Translate] Contact`,
            },
          };
        } else {
          template = {
            placeholder:
              locale === 'en'
                ? 'Add your translations here'
                : `[TODO: Translate] Add your translations here`,
          };
        }

        fs.writeFileSync(filePath, JSON.stringify(template, null, 2));
      }
    }

    console.log(`  ✅ Struttura creata per ${locale}`);
  }
}

// Esegui solo se chiamato direttamente
if (require.main === module) {
  initProject().catch(console.error);
}

module.exports = { initProject };

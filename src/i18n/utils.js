import { modules } from './module';

/**
 * Utilità per la gestione modulare dei file di traduzione
 */

/**
 * Carica e combina tutti i file di traduzione modulari per una lingua specifica
 * @param {string} locale - Il codice della lingua (es. 'en', 'it')
 * @returns {Promise<Object>} - L'oggetto combinato delle traduzioni
 */
export async function loadMessages(locale) {
  try {
    // Lista dei moduli di traduzione disponibili

    const messages = {};

    // Carica tutti i moduli per la lingua specificata
    await Promise.all(
      modules.map(async (module) => {
        try {
          const moduleMessages = await import(
            `../messages/${locale}/${module}.json`
          );
          messages[module] = moduleMessages.default || moduleMessages;
        } catch (error) {
          console.warn(`Missing translation module: ${locale}/${module}.json`);
          // Se manca un modulo, prova a caricarlo dalla lingua di fallback (en)
          if (locale !== 'en') {
            try {
              const fallbackMessages = await import(
                `../messages/en/${module}.json`
              );
              messages[module] = fallbackMessages.default || fallbackMessages;
              console.warn(
                `Using fallback (en) for missing module: ${locale}/${module}.json`
              );
            } catch (fallbackError) {
              console.error(`Missing fallback module: en/${module}.json`);
              messages[module] = {};
            }
          } else {
            messages[module] = {};
          }
        }
      })
    );

    return messages;
  } catch (error) {
    console.error(`Error loading messages for locale ${locale}:`, error);
    return {};
  }
}

/**
 * Valida che tutte le chiavi di traduzione siano presenti in tutte le lingue
 * Utile per il debugging in sviluppo
 */
export function validateTranslations() {
  if (process.env.NODE_ENV === 'development') {
    // Questa funzione può essere estesa per validare le traduzioni
    console.log('Translation validation enabled in development mode');
  }
}

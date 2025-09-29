# Next.js Template with next-intl

Un template Next.js completo con internazionalizzazione utilizzando next-intl e un sistema di gestione delle traduzioni automatizzato.

## 🏗️ Struttura delle Cartelle - Best Practices

### Struttura Raccomandata per next-intl

```
src/
├── app/
│   ├── [locale]/                    # Route dinamiche per le lingue
│   │   ├── layout.tsx              # Layout principale con provider i18n
│   │   ├── page.tsx                # Home page
│   │   └── about/
│   │       └── page.tsx            # Pagine aggiuntive
│   └── globals.css
├── i18n/                           # Configurazione i18n
│   ├── lang.ts                     # Lista delle lingue supportate
│   ├── module.ts                   # Lista dei moduli di traduzione
│   ├── request.ts                  # Configurazione delle richieste
│   ├── routing.ts                  # Configurazione del routing
│   └── utils.js                    # Utilities per i18n
├── messages/                       # Traduzioni organizzate per lingua
│   ├── en/                         # Inglese (lingua base)
│   │   ├── home.json              # Traduzioni per la home
│   │   ├── common.json            # Traduzioni comuni (bottoni, messaggi)
│   │   └── navigation.json        # Menu e navigazione
│   ├── it/                         # Italiano
│   │   ├── home.json
│   │   ├── common.json
│   │   └── navigation.json
│   └── [altre-lingue]/
├── components/                     # Componenti React
└── lib/                           # Utilities generali
```

## 🌐 Sistema di Gestione delle Traduzioni

### Comandi Disponibili

```bash
# Validare tutte le traduzioni
npm run i18n:validate

# Controllare traduzioni mancanti
npm run i18n:missing

# Generare template per una nuova lingua
npm run i18n:generate <locale>

# Generare template per tutte le lingue
npm run i18n:generate-all
```

### Aggiungere una Nuova Lingua

1. **Aggiorna il file `src/i18n/lang.ts`:**
```typescript
export const locales = ['en', 'it', 'es', 'de', 'fr']; // Aggiungi 'fr'
```

2. **Genera automaticamente i template:**
```bash
npm run i18n:generate fr
```

3. **Traduci i contenuti nei file generati in `src/messages/fr/`**

### Aggiungere un Nuovo Modulo di Traduzioni

1. **Aggiorna il file `src/i18n/module.ts`:**
```typescript
export const modules = ['home', 'common', 'navigation', 'footer']; // Aggiungi 'footer'
```

2. **Crea il file inglese base in `src/messages/en/footer.json`:**
```json
{
  "copyright": "© 2025 Your Company",
  "links": {
    "privacy": "Privacy Policy",
    "terms": "Terms of Service"
  }
}
```

3. **Genera i template per tutte le lingue:**
```bash
npm run i18n:generate-all
```

## 📋 Best Practices

### Organizzazione dei Moduli
- **`home.json`**: Contenuti specifici della homepage
- **`common.json`**: Elementi riutilizzabili (bottoni, messaggi di errore, loading)
- **`navigation.json`**: Menu, breadcrumb, link di navigazione
- **`[feature].json`**: Moduli specifici per feature (es. `auth.json`, `profile.json`)

### Struttura delle Chiavi
```json
{
  "section": {
    "subsection": {
      "key": "Valore tradotto"
    }
  }
}
```

### Esempi di Uso nei Componenti
```tsx
import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  
  return (
    <div>
      <h1>{t('title')}</h1>
      <button>{tCommon('buttons.submit')}</button>
    </div>
  );
}
```

## 🔧 Configurazione Avanzata

### Aggiunta di Interpolazione
```json
{
  "welcome": "Benvenuto, {name}!"
}
```

```tsx
t('welcome', { name: 'Marco' }) // "Benvenuto, Marco!"
```

### Pluralizzazione
```json
{
  "items": {
    "zero": "Nessun elemento",
    "one": "Un elemento",
    "other": "{count} elementi"
  }
}
```

```tsx
t('items', { count: 5 }) // "5 elementi"
```

## 🚀 Deploy

Il template è configurato per funzionare con:
- **Vercel** (configurazione automatica)
- **Netlify** (con redirect per i18n)
- **Docker** (configurazione inclusa)

## 📖 Documentazione

Per maggiori informazioni consulta la [documentazione ufficiale di next-intl](https://next-intl-docs.vercel.app/).

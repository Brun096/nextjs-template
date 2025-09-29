# 🌐 Next.js Template with next-intl

Un template completo per progetti Next.js con internazionalizzazione (i18n) utilizzando next-intl, sistema automatizzato di gestione delle traduzioni e best practices per progetti scalabili.

## ✨ Caratteristiche

- 🌍 **Internazionalizzazione completa** con next-intl
- 🔧 **Sistema automatizzato** di gestione delle traduzioni
- 📁 **Struttura organizzata** e scalabile
- 🎨 **Tailwind CSS** per lo styling
- 🚀 **Pronto per il deploy** su Vercel, Netlify, Docker
- 📖 **Documentazione completa** e guide

## 🚀 Quick Start

### 1. Clona il template

```bash
git clone <repository-url>
cd template-nextjs
```

### 2. Configura il progetto

```bash
npm run init-project
```

Questo comando ti guiderà nella configurazione iniziale:

- Nome del progetto
- Lingue da supportare
- Moduli di traduzione iniziali

### 3. Installa le dipendenze

```bash
npm install
```

### 4. Avvia il server di sviluppo

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) per vedere il risultato.

## 🌐 Gestione delle Traduzioni

### Comandi Disponibili

```bash
# Validare tutte le traduzioni
npm run i18n:validate

# Generare template per una nuova lingua
npm run i18n:generate <locale>

# Generare template per tutte le lingue
npm run i18n:generate-all

# Configurazione iniziale del progetto
npm run init-project
```

### Struttura delle Traduzioni

```
src/messages/
├── en/                 # Inglese (lingua base)
│   ├── home.json      # Contenuti homepage
│   ├── common.json    # Elementi comuni
│   └── navigation.json # Menu e navigazione
├── it/                # Italiano
├── es/                # Spagnolo
└── de/                # Tedesco
```

## 📁 Struttura del Progetto

```
template-nextjs/
├── src/
│   ├── app/[locale]/       # Route internazionalizzate
│   ├── i18n/              # Configurazione i18n
│   ├── messages/          # File di traduzione
│   ├── components/        # Componenti React
│   └── lib/              # Utilities
├── scripts/              # Script di automazione
├── docs/                # Documentazione
└── .vscode/            # Configurazione VS Code
```

## 🛠️ Tecnologie Utilizzate

- **Next.js 15** - Framework React
- **next-intl** - Internazionalizzazione
- **Tailwind CSS** - Styling
- **TypeScript** - Type safety
- **ESLint** - Linting
- **Prettier** - Code formatting

## 📖 Documentazione

- [📋 Guida completa all'i18n](./docs/I18N_GUIDE.md) - Best practices e configurazione avanzata
- [🏗️ Struttura del progetto](./docs/PROJECT_STRUCTURE.md) - Organizzazione delle cartelle
- [🚀 Deploy](./docs/DEPLOYMENT.md) - Guide per il deployment

## 🤝 Contribuire

1. Fork del progetto
2. Crea un branch per la tua feature (`git checkout -b feature/AmazingFeature`)
3. Commit delle modifiche (`git commit -m 'Add some AmazingFeature'`)
4. Push del branch (`git push origin feature/AmazingFeature`)
5. Apri una Pull Request

## 📝 Licenza

Questo progetto è licenziato sotto la licenza MIT - vedi il file [LICENSE](LICENSE) per i dettagli.

## 🎯 Best Practices Implementate

- ✅ Struttura scalabile per progetti enterprise
- ✅ Sistema automatizzato di validazione traduzioni
- ✅ Configurazione ottimizzata per performance
- ✅ Type safety completo con TypeScript
- ✅ Configurazione VS Code ottimizzata
- ✅ Scripts di automazione per sviluppatori
- ✅ Documentazione completa e guide

---

🌟 **Stella questo repository se ti è stato utile!**

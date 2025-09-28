# Word Combos App 📱

A simple React Native (Expo) mobile app that displays fun word combinations.  
The goal is to provide a lightweight, engaging app with category-based word pairs, with future expansion planned.

---

## 🚀 Features
- Random word combos (e.g., `Tea - Coffee`, `Ola - Uber`, `Cricket - Football`)
- Categorized combos (Food, Places, Entertainment, Tech, etc.)
- Clean UI with React Native
- Cross-platform support (Android & iOS)

---

## 🛠️ Tech Stack
- **React Native (Expo)**
- **TypeScript**
- **Expo Go** (for testing on device)
- **GitHub** (for version control)
- **Play Store** (for future publishing)

---

## 📂 Project Structure

```
word-combos-app/
│
├── assets/               # Images, icons, etc.
├── components/           # Reusable UI components
│   ├── ComboCard.tsx
│   ├── Header.tsx
│   └── CategoryList.tsx
│
├── data/                 # Static data (combos list, categories)
│   └── combos.ts
│
├── screens/              # App screens
│   ├── HomeScreen.tsx
│   └── CategoriesScreen.tsx
│
├── App.tsx               # Entry point (minimal, uses navigation)
├── package.json
├── tsconfig.json
├── app.json              # Expo config
└── README.md             # Project documentation
```

---

## ⚙️ Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/word-combos-app.git
   cd word-combos-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start Expo development server:
   ```bash
   npx expo start
   ```

4. Open in **Expo Go app** (Android/iOS) by scanning the QR code.

---

## 📱 Running on Device
- Install **Expo Go** from Play Store/App Store.
- Run `npx expo start` and scan the QR code.

---

## 📦 Future Roadmap
- ✅ Basic combo display
- 🔲 Search functionality
- 🔲 User favorites
- 🔲 Publish on Play Store

---

## 🤝 Contributing
Contributions are welcome!  
Please fork the repo and create a PR for review.

---

## 📄 License
This project is licensed under the **MIT License**.

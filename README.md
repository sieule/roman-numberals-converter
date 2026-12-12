# Roman Numerals Converter

A simple, interactive web tool that converts between Arabic (natural) numbers and Roman numerals in real-time. Perfect for learning, quick reference, or everyday use.

## 🚀 Live Demo

Check out the live demo: [https://sieu.io.vn/github/roman-numberals-converter/](https://sieu.io.vn/github/roman-numberals-converter/)

## ✨ Features

- **Two-Way Conversion** – Convert Arabic numbers to Roman numerals and vice versa
- **Real-Time Updates** – See the conversion result instantly as you type
- **Clean Interface** – Minimal, user-friendly design with a clear layout
- **Responsive** – Works on desktop, tablet, and mobile devices
- **Multi-language Support (VI/EN/JA):** Fully localized in Vietnamese, English, and Japanese with instant, reload-free switching, persistent user preferences (`localStorage`), and embedded translation dictionaries for maximum performance.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)

## 📁 Project Structure

```
roman-numberals-converter/
├── index.html              # Main HTML file
├── style.css               # Stylesheet
├── script.js               # JavaScript conversion logic
└── README.md               # Project documentation
```


## 🔧 Installation & Usage

1. **Clone the repository**
   ```bash
   git clone https://github.com/sieule/roman-numberals-converter.git
   ```
2. **Navigate to the project folder**   
   ```bash
   cd roman-numberals-converter
   ```
3. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local development server (e.g., Live Server in VS Code)

## 📝 How It Works

1. **Enter an Arabic number** – Type any natural number (e.g., 2024) into the "Số tự nhiên (Ả Rập)" field
2. **View the Roman numeral** – The corresponding Roman numeral (e.g., MMXXIV) appears instantly in the second field
3. **Enter a Roman numeral** – Type a valid Roman numeral (e.g., XIV) into the "Số La Mã" field
4. **View the Arabic number** – The corresponding Arabic number (e.g., 14) appears instantly in the first field
5. **Clear both fields** – Click the "Xóa" (Clear) button to reset both input fields

The conversion happens automatically as you type, with no need to press a submit button.

## 🤝 Contributing

Contributions are welcome! Feel free to submit a Pull Request or open an Issue.
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### 🛠️ For Developers (How to add/edit translations)
To add a new language or modify existing text:
1. Open the `script.js` file.
2. Locate the `DEFAULT_TRANSLATIONS` object.
3. Add a new language key (e.g., `fr` for French) and provide the translations for all keys. 
   *Example:*
   ```javascript
   const DEFAULT_TRANSLATIONS = {
     vi: { /* ... */ },
     en: { /* ... */ },
     ja: { /* ... */ },
     // Add new language here:
     fr: {
       page_title: "...",
       // ... other keys
     }
   };
   ```

## 📄 License
This project is open-source and available under the MIT License.

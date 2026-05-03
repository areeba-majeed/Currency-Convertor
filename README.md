# Currency Converter

A modern, responsive currency converter web application built with React, Vite, and Tailwind CSS. This project was created as part of frontend development practice to demonstrate API integration, custom hooks, and component-based architecture.

## 🚀 Features

- **Real-time Currency Conversion**: Fetches live exchange rates from a free currency API
- **Intuitive UI**: Clean, user-friendly interface with a beautiful background image
- **Currency Selection**: Dropdown menus for selecting from and to currencies
- **Amount Input**: Numeric input for the amount to convert
- **Swap Functionality**: Easily swap between from and to currencies with a single click
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Custom Hook**: Demonstrates the use of a custom React hook for API data fetching

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: Tailwind CSS 3.4.17
- **UI Components**: React Select 5.10.2 for enhanced dropdowns
- **Language**: JavaScript (ES6+)
- **API**: Currency API (https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/)

## 📁 Project Structure

```
CurrencyChanger/
├── public/
│   └── vite.svg
├── src/
│   ├── assets/
│   ├── currencyComponents/
│   │   ├── Currency.js          # Custom hook for API integration
│   │   └── Inputbox.jsx         # Reusable input component
│   ├── App.jsx                  # Main application component
│   ├── App.css
│   ├── index.css
│   └── main.jsx                 # Application entry point
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── eslint.config.js
└── README.md
```

## 🔧 Installation & Setup

1. **Clone the repository** (if applicable) or navigate to the project directory:
   ```bash
   cd CurrencyChanger
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser** and navigate to `http://localhost:5173` to view the application.

## 📖 Usage

1. **Enter Amount**: Type the amount you want to convert in the "From" input field.

2. **Select Currencies**:
   - Choose the source currency from the "From" dropdown
   - Choose the target currency from the "To" dropdown

3. **Convert**: Click the "Convert" button to see the converted amount.

4. **Swap Currencies**: Use the "Swap" button to quickly switch between from and to currencies.

## 🔌 API Integration

The application integrates with the [Currency API](https://github.com/fawazahmed0/currency-api) to fetch real-time exchange rates.

### API Endpoint
```
https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/{currency}.json
```

### Custom Hook: `useCurrencyinfo`

The `useCurrencyinfo` custom hook handles API fetching and data management:

```javascript
function useCurrencyinfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      .then((res) => res.json())
      .then((res) => setData(res[currency]));
  }, [currency]);

  return data;
}
```

This hook:
- Takes a currency code as a parameter
- Fetches exchange rates for that currency
- Returns the rates data for use in components

## 🎨 UI Components

### Input Component (`Inputbox.jsx`)

A reusable component that combines:
- Amount input field
- Currency selection dropdown
- Proper labeling and accessibility features

### Main App Component (`App.jsx`)

The root component that:
- Manages application state (amount, currencies, converted amount)
- Handles user interactions (convert, swap)
- Renders the UI with a responsive layout

## 📱 Responsive Design

The application uses Tailwind CSS for responsive design:
- Mobile-first approach
- Flexible layouts that adapt to different screen sizes
- Touch-friendly interface elements

## 🚀 Build & Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Lint Code
```bash
npm run lint
```

## 🎯 Learning Outcomes

This project demonstrates:
- **React Hooks**: useState, useEffect, custom hooks
- **API Integration**: Fetching data from external APIs
- **Component Composition**: Building reusable UI components
- **State Management**: Managing complex state in React applications
- **CSS Frameworks**: Using Tailwind CSS for rapid UI development
- **Modern JavaScript**: ES6+ features and best practices
- **Build Tools**: Using Vite for fast development and optimized builds

## 🤝 Contributing

This is a practice project, but feel free to:
- Report bugs
- Suggest improvements
- Fork and modify for your own learning

## 📄 License

This project is for educational purposes. Feel free to use and modify as needed.

---

**Built with ❤️ during frontend development practice**
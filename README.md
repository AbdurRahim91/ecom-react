# Lumina Commerce

![Lumina Commerce](https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2560&auto=format&fit=crop)

Lumina Commerce is a modern, premium, and production-ready eCommerce frontend built with React.js. It features a clean, minimalist design inspired by leading Direct-to-Consumer (DTC) brands, focusing on typography, whitespace, and smooth user interactions.

## 🚀 Key Features

- **Modern Architecture:** Built on Vite for lightning-fast HMR and optimized production builds.
- **State Management:** Seamless global state handling using `Zustand` (Cart, Wishlist, User state) with local storage persistence.
- **Dynamic Routing:** Client-side routing with `react-router-dom` covering Shop, Categories, Search, Cart, Checkout, and User Accounts.
- **Premium UI/UX:** Styled entirely with `Tailwind CSS v4`, featuring responsive layouts, micro-animations, and a sleek monochromatic design system.
- **Fully Functional Cart & Checkout:** A complete, multi-step checkout flow (Information -> Shipping -> Payment) designed to reduce cart abandonment.
- **Search & Filtering:** Robust product filtering by category, price, and newest arrivals, plus a dedicated global search engine.
- **Wishlist System:** Users can save favorite items which instantly sync to the header badge and their personal account dashboard.
- **Mock Data Engine:** Includes a localized JSON-like database of products with realistic Unsplash imagery to simulate a live backend.

## 🛠 Technology Stack

- **Core:** React 18, Vite
- **Routing:** React Router v6
- **Styling:** Tailwind CSS v4, CLSX, Tailwind Merge
- **State Management:** Zustand (with persist middleware)
- **Icons:** Lucide React
- **Forms:** React Hook Form (ready for integration)

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/lumina-commerce.git
   cd lumina-commerce
   ```

2. **Install dependencies:**
   Ensure you have Node.js (v20+) installed.
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

4. **Build for production:**
   ```bash
   npm run build
   ```
   This will output the optimized static files to the `dist/` directory.

## 📁 Project Structure

```text
src/
├── components/
│   ├── common/      # Reusable UI components (Buttons, Inputs, etc.)
│   ├── layout/      # Header, Footer, MainLayout
│   └── product/     # ProductCard, Grids, etc.
├── data/            # Mock database (products.js)
├── pages/           # Page-level components (Home, Shop, Checkout, etc.)
├── routes/          # Application routing configuration
├── store/           # Zustand state managers (Cart, Wishlist)
├── utils/           # Helper functions (Tailwind class merging)
├── App.jsx          # Root component
└── main.jsx         # Application entry point
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Developed by Rahim*

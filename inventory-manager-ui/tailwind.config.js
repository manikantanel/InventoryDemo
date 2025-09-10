// tailwind.config.js
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // ✅ All component files
    "./public/index.html"
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};


//Create files like:
//src/components/InventoryCard.js
//src/components/StockTable.js
//rc/pages/Dashboard.js
//And route with react-router-dom:
//npm install react-router-dom
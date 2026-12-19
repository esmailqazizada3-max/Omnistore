import Header from "./components/Header";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";

import products from "./data/Products";

import "./App.css";

function App() {
  return (
    <div className="app">
      <Header />

      <main>
        <ProductGrid products={products} />
      </main>

      <Footer />
    </div>
  );
}

export default App;

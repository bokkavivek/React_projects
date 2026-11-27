import React, { useMemo, useState } from "react";
import { products } from "./challenges/products";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(price);

const categoryIcons = {
  Electronics: "⌘",
  Clothing: "✦",
  Books: "▤"
};

function App() {
  // State stores only the values controlled by the user.
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("default");

  // Build category options from the product data (not a hard-coded list).
  const categories = ["All", ...new Set(products.map((product) => product.category))];

  // Derive the visible products during render. Do not store this list in useState.
  const visibleProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesName = product.name.toLowerCase().includes(search);
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesName && matchesCategory;
    });

    // sort() changes the array it is called on, so sort a copy.
    const sorted = [...filtered];

    if (sortBy === "price-low") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating-high") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [searchTerm, selectedCategory, sortBy]);

  // Stretch goal: calculate average price of currently visible products.
  const averagePrice =
    visibleProducts.length === 0
      ? 0
      : visibleProducts.reduce((total, product) => total + product.price, 0) /
        visibleProducts.length;

  function clearFilters() {
    setSearchTerm("");
    setSelectedCategory("All");
    setSortBy("default");
  }

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Shoply home">
          <span className="brand-mark">S</span>
          <span>shoply<span className="brand-dot">.</span></span>
        </a>
        <span className="topbar-note">Vivek React Challenge</span>
      </header>

      <section className="intro">
        <div className="eyebrow"><span className="eyebrow-line" /> SIMPLE SHOPPING, MADE EASY</div>
        <h1>Find your next<br /><span>favorite thing.</span></h1>
        <p className="intro-copy">
          Explore the collection. Search, filter, and sort to find exactly what you need.
        </p>
      </section>

      <section className="catalog" aria-label="Product catalogue">
        <div className="catalog-heading">
          <div>
            <p className="section-kicker">THE COLLECTION</p>
            <h2>All products <span className="count-pill">{visibleProducts.length}</span></h2>
          </div>
          <button className="clear-button" onClick={clearFilters} type="button">
            <span aria-hidden="true">↺</span> Clear filters
          </button>
        </div>

        <div className="filter-panel">
          <label className="search-field">
            <span className="search-icon" aria-hidden="true">⌕</span>
            <span className="sr-only">Search products</span>
            <input
              type="search"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />
            <kbd>⌘ K</kbd>
          </label>

          <label className="select-field">
            <span className="field-label">CATEGORY</span>
            <select
              value={selectedCategory}
              onChange={(event) => setSelectedCategory(event.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </label>

          <label className="select-field sort-field">
            <span className="field-label">SORT BY</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
              <option value="default">Recommended</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating-high">Rating: High to Low</option>
            </select>
          </label>
        </div>

        <div className="results-line">
          <p>Showing <strong>{visibleProducts.length}</strong> of {products.length} products</p>
          <p className="results-hint">Curated essentials for everyday life</p>
        </div>

        {visibleProducts.length > 0 ? (
          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className={`product-art art-${product.category.toLowerCase()}`}>
                  <span className="art-category">{product.category}</span>
                  <span className="art-symbol" aria-hidden="true">
                    {categoryIcons[product.category]}
                  </span>
                  <span className="art-id">№ {String(product.id).padStart(2, "0")}</span>
                </div>
                <div className="product-info">
                  <div className="product-title-row">
                    <h3>{product.name}</h3>
                    <span className="rating"><span aria-hidden="true">★</span> {product.rating.toFixed(1)}</span>
                  </div>
                  <p className="product-category">{product.category}</p>
                  <div className="product-bottom">
                    <strong>{formatPrice(product.price)}</strong>
                    <span className="view-label">PRODUCT <span aria-hidden="true">↗</span></span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">⌕</span>
            <h3>No products found</h3>
            <p>Try another search term or clear your filters.</p>
            <button className="primary-button" onClick={clearFilters} type="button">
              Clear all filters
            </button>
          </div>
        )}

        <div className="average-panel">
          <div>
            <span className="average-label">AVERAGE PRICE · VISIBLE PRODUCTS</span>
            <p>Based on your current filters</p>
          </div>
          <strong>{visibleProducts.length ? formatPrice(Math.round(averagePrice)) : "—"}</strong>
        </div>
      </section>

      <footer className="footer">
        <span>shoply<span className="brand-dot">.</span></span>
        <span>Built with React · Search / Filter / Sort</span>
      </footer>
    </main>
  );
}

export default App;
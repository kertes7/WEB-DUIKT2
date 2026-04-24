import { useState } from "react";
import Product from "./components/Product/Product";
import { products } from "./data/products";
import "./App.css";

export default function App() {
  const semester = "React + Vite";
  const [purchaseCounts, setPurchaseCounts] = useState(() =>
    Object.fromEntries(products.map((product) => [product.id, 0])),
  );

  const handleBuy = (productId) => {
    setPurchaseCounts((current) => ({
      ...current,
      [productId]: current[productId] + 1,
    }));
  };

  const totalPurchased = Object.values(purchaseCounts).reduce((sum, count) => sum + count, 0);

  return (
    <>
      <header className="hero">
        <div>
          <p className="eyebrow">Практична робота №8</p>
          <h1>My Shop</h1>
          <p className="lead">
            Приклад застосунку на {semester} з компонентами, пропсами, списком товарів і керуванням станом покупки.
          </p>
        </div>
        <div className="summary">
          <span className="summary__label">Куплено всього</span>
          <strong>{totalPurchased}</strong>
        </div>
      </header>

      <main className="page">
        <section className="intro-card">
          <h2>Каталог магазину</h2>
          <ul>
            <li>JSX і фрагменти</li>
            <li>Компонент Product</li>
            <li>Передача даних через props</li>
            <li>Рендеринг списку через map()</li>
            <li>Керування станом через useState()</li>
          </ul>
        </section>

        <section className="product-grid">
          {products.map((product) => (
            <Product
              key={product.id}
              {...product}
              boughtCount={purchaseCounts[product.id]}
              onBuy={() => handleBuy(product.id)}
            />
          ))}
        </section>
      </main>
    </>
  );
}

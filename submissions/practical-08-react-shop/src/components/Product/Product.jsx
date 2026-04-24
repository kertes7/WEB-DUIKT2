import "./Product.css";

export default function Product({ title, price, img, description, accent, boughtCount, onBuy }) {
  return (
    <article className="product-card" style={{ "--accent-color": accent }}>
      <img src={img} alt={title} className="product-card__image" />
      <div className="product-card__content">
        <p className="product-card__tag">Товар</p>
        <h2>{title}</h2>
        <p className="product-card__description">{description}</p>
        <p className="product-card__price">Ціна: {price} грн</p>
      </div>
      <div className="product-card__footer">
        <p>Куплено: {boughtCount}</p>
        <button onClick={onBuy}>Купити</button>
      </div>
    </article>
  );
}

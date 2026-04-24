import styles from "./UpgradeCard.module.css";

const formatter = new Intl.NumberFormat("uk-UA");

export default function UpgradeCard({ label, description, effect, cost, level, disabled, onBuy }) {
  return (
    <article className={styles.card}>
      <div>
        <p className={styles.tag}>Upgrade</p>
        <h3>{label}</h3>
        <p className={styles.description}>{description}</p>
        <p className={styles.effect}>{effect}</p>
      </div>
      <div className={styles.footer}>
        <div>
          <span>Рівень: {level}</span>
          <strong>{formatter.format(cost)} credits</strong>
        </div>
        <button disabled={disabled} onClick={onBuy}>
          Купити
        </button>
      </div>
    </article>
  );
}

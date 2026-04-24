import styles from "./ResourceBar.module.css";

const formatter = new Intl.NumberFormat("uk-UA");

function ResourceItem({ label, value }) {
  return (
    <div className={styles.item}>
      <span>{label}</span>
      <strong>{formatter.format(value)}</strong>
    </div>
  );
}

export default function ResourceBar({ credits, duiktcoins, clickValue, passiveIncome, lifetimeEarned }) {
  return (
    <section className={styles.bar}>
      <ResourceItem label="Credits" value={credits} />
      <ResourceItem label="Duiktcoins" value={duiktcoins} />
      <ResourceItem label="Click Value" value={clickValue} />
      <ResourceItem label="Passive / sec" value={passiveIncome} />
      <ResourceItem label="Lifetime Earned" value={lifetimeEarned} />
    </section>
  );
}

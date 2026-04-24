import styles from "./EventLog.module.css";

export default function EventLog({ entries }) {
  return (
    <section className={styles.panel}>
      <h2>Журнал подій</h2>
      <ul className={styles.list}>
        {entries.map((entry, index) => (
          <li key={`${entry}-${index}`}>{entry}</li>
        ))}
      </ul>
    </section>
  );
}

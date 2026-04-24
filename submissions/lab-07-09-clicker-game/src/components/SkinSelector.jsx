import styles from "./SkinSelector.module.css";

const formatter = new Intl.NumberFormat("uk-UA");

export default function SkinSelector({ skins, unlockedSkins, selectedSkin, onApply }) {
  return (
    <div className={styles.grid}>
      {skins.map((skin) => {
        const unlocked = unlockedSkins.includes(skin.id);
        const active = selectedSkin === skin.id;

        return (
          <article
            key={skin.id}
            className={styles.card}
            style={{
              "--skin-accent": skin.accent,
              "--skin-glow": skin.glow,
            }}
          >
            <div>
              <p className={styles.tag}>{unlocked ? "Unlocked" : "Locked"}</p>
              <h3>{skin.name}</h3>
              <p>{unlocked ? "Готовий до використання." : `Ціна: ${formatter.format(skin.price)} credits`}</p>
            </div>
            <button className={active ? styles.activeButton : ""} onClick={() => onApply(skin.id)}>
              {active ? "Активний" : unlocked ? "Застосувати" : "Купити"}
            </button>
          </article>
        );
      })}
    </div>
  );
}

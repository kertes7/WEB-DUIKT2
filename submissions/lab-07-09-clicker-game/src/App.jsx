import styles from "./App.module.css";
import EventLog from "./components/EventLog";
import ResourceBar from "./components/ResourceBar";
import SkinSelector from "./components/SkinSelector";
import UpgradeCard from "./components/UpgradeCard";
import { getSkinById, SKINS } from "./features/skins";
import { UPGRADE_DEFINITIONS, getUpgradeCost } from "./features/upgrades";
import { useClickerGame } from "./hooks/useClickerGame";

function remainingSeconds(timestamp, now) {
  return Math.max(0, Math.ceil((timestamp - now) / 1000));
}

export default function App() {
  const {
    ready,
    now,
    state,
    clickValue,
    passiveIncome,
    prestigeGain,
    visibleCombo,
    critChance,
    isBoosterActive,
    isStoreLocked,
    clickCore,
    buyUpgrade,
    openCase,
    spinWheel,
    buyTurbo,
    applySkin,
    prestige,
  } = useClickerGame();

  const activeSkin = getSkinById(state.selectedSkin);

  if (!ready) {
    return <div className={styles.loading}>Завантаження гри...</div>;
  }

  return (
    <main
      className={styles.app}
      style={{
        "--accent": activeSkin.accent,
        "--glow": activeSkin.glow,
        "--panel": activeSkin.panel,
        "--backdrop": activeSkin.background,
      }}
    >
      <header className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Лабораторний проєкт 07–09</p>
          <h1>Duikt Clicker</h1>
          <p className={styles.lead}>
            SPA-гра на React + Vite з прокачкою, бонусами, антибонусами, скінами, престижем і збереженням у IndexedDB.
          </p>
        </div>

        <div className={styles.heroCard}>
          <span>Додаткова вимога</span>
          <strong>Оффлайн дохід</strong>
          <p>Після повернення в гру ви отримуєте накопичений пасивний дохід.</p>
        </div>
      </header>

      <ResourceBar
        credits={state.credits}
        duiktcoins={state.duiktcoins}
        clickValue={clickValue}
        passiveIncome={passiveIncome}
        lifetimeEarned={state.lifetimeEarned}
      />

      <section className={styles.centerpiece}>
        <div className={styles.coreZone}>
          <button className={styles.coreButton} onClick={clickCore}>
            +{clickValue}
          </button>
          <div className={styles.coreMeta}>
            <span>Серія: {visibleCombo}</span>
            <span>Крит: {(critChance * 100).toFixed(0)}%</span>
            <span>{isBoosterActive ? `Turbo: ${remainingSeconds(state.boosterUntil, now)}с` : "Turbo неактивний"}</span>
          </div>
        </div>

        <div className={styles.bonusPanel}>
          <h2>Бонуси</h2>
          <div className={styles.actions}>
            <button onClick={openCase}>Відкрити кейс (180)</button>
            <button onClick={spinWheel}>
              {state.wheelCooldownUntil > now ? `Колесо: ${remainingSeconds(state.wheelCooldownUntil, now)}с` : "Крутити колесо"}
            </button>
            <button onClick={buyTurbo}>Turbo x2 (260)</button>
          </div>
        </div>
      </section>

      <section className={styles.columns}>
        <div className={styles.mainColumn}>
          <section className={styles.panel}>
            <div className={styles.sectionHeader}>
              <h2>Апгрейди</h2>
              <span>{isStoreLocked ? "Магазин заблоковано DDoS-ефектом" : "Магазин активний"}</span>
            </div>

            <div className={styles.upgradeGrid}>
              {UPGRADE_DEFINITIONS.map((upgrade) => (
                <UpgradeCard
                  key={upgrade.id}
                  {...upgrade}
                  level={state.upgrades[upgrade.id]}
                  cost={getUpgradeCost(upgrade.baseCost, state.upgrades[upgrade.id])}
                  disabled={isStoreLocked}
                  onBuy={() => buyUpgrade(upgrade.id)}
                />
              ))}
            </div>
          </section>

          <EventLog entries={state.eventLog} />
        </div>

        <aside className={styles.sideColumn}>
          <section className={styles.panel}>
            <h2>Антибонуси</h2>
            <div className={styles.statusList}>
              <div>
                <strong>Virus</strong>
                <span>{state.antiEffects.virusUntil > now ? `${remainingSeconds(state.antiEffects.virusUntil, now)}с` : "неактивний"}</span>
              </div>
              <div>
                <strong>DDoS</strong>
                <span>{state.antiEffects.ddosUntil > now ? `${remainingSeconds(state.antiEffects.ddosUntil, now)}с` : "неактивний"}</span>
              </div>
              <div>
                <strong>Blackout</strong>
                <span>{state.antiEffects.blackoutUntil > now ? `${remainingSeconds(state.antiEffects.blackoutUntil, now)}с` : "неактивний"}</span>
              </div>
            </div>
          </section>

          <section className={styles.panel}>
            <h2>Престиж</h2>
            <p className={styles.panelText}>
              Поточний забіг заробив {state.currentRunEarned} кредитів. Наступний престиж дасть {prestigeGain} Duiktcoins.
            </p>
            <button
              onClick={() => {
                if (prestigeGain > 0 && window.confirm(`Скинути прогрес і отримати ${prestigeGain} Duiktcoins?`)) {
                  prestige();
                }
              }}
            >
              Виконати престиж
            </button>
          </section>

          <section className={styles.panel}>
            <h2>Скіни</h2>
            <SkinSelector
              skins={SKINS}
              unlockedSkins={state.unlockedSkins}
              selectedSkin={state.selectedSkin}
              onApply={applySkin}
            />
          </section>
        </aside>
      </section>
    </main>
  );
}

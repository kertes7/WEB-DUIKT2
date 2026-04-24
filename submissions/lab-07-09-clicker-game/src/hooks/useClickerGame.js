import { useEffect, useState } from "react";
import { loadGameState, saveGameState } from "../db/gameStorage";
import { SKINS } from "../features/skins";
import { UPGRADE_DEFINITIONS, getUpgradeCost } from "../features/upgrades";

const MAX_LOG_ENTRIES = 9;

function createInitialState() {
  return {
    credits: 0,
    duiktcoins: 0,
    lifetimeEarned: 0,
    currentRunEarned: 0,
    totalClicks: 0,
    upgrades: {
      clickPower: 0,
      autoClicker: 0,
      passiveIncome: 0,
      combo: 0,
      crit: 0,
    },
    selectedSkin: "ember",
    unlockedSkins: ["ember"],
    wheelCooldownUntil: 0,
    boosterUntil: 0,
    antiEffects: {
      virusUntil: 0,
      ddosUntil: 0,
      blackoutUntil: 0,
    },
    comboStreak: 0,
    lastClickAt: 0,
    eventLog: ["Гру ініціалізовано. Натисніть центральну кнопку, щоб отримати перші кредити."],
    lastActiveAt: Date.now(),
  };
}

function timeStamp() {
  return new Date().toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function appendLog(logEntries, message) {
  return [`${timeStamp()} — ${message}`, ...logEntries].slice(0, MAX_LOG_ENTRIES);
}

function sanitizeStoredState(storedState) {
  const initialState = createInitialState();

  return {
    ...initialState,
    ...storedState,
    upgrades: {
      ...initialState.upgrades,
      ...storedState?.upgrades,
    },
    antiEffects: {
      ...initialState.antiEffects,
      ...storedState?.antiEffects,
    },
    unlockedSkins: storedState?.unlockedSkins?.length ? storedState.unlockedSkins : ["ember"],
    eventLog: storedState?.eventLog?.length ? storedState.eventLog : initialState.eventLog,
  };
}

function getPrestigeMultiplier(state) {
  return 1 + state.duiktcoins * 0.12;
}

function getBoosterMultiplier(state, now) {
  return state.boosterUntil > now ? 2 : 1;
}

function getVirusMultiplier(state, now) {
  return state.antiEffects.virusUntil > now ? 0.5 : 1;
}

function getVisibleCombo(state, now) {
  return now - state.lastClickAt > 1800 ? 0 : state.comboStreak;
}

function getCritChance(state) {
  return Math.min(0.45, state.upgrades.crit * 0.08);
}

function computeClickReward(state, now, comboStreak) {
  const comboFactor = 1 + state.upgrades.combo * Math.min(comboStreak, 10) * 0.08;
  const baseClick = 1 + state.upgrades.clickPower * 1.4;

  return Math.max(
    1,
    Math.round(
      baseClick *
        comboFactor *
        getPrestigeMultiplier(state) *
        getBoosterMultiplier(state, now) *
        getVirusMultiplier(state, now),
    ),
  );
}

function computePassiveIncome(state, now) {
  if (state.antiEffects.blackoutUntil > now) {
    return 0;
  }

  return Math.round(
    (state.upgrades.autoClicker * 2 + state.upgrades.passiveIncome * 4) *
      getPrestigeMultiplier(state) *
      getBoosterMultiplier(state, now),
  );
}

function updateEarnedValues(state, amount) {
  return {
    ...state,
    credits: state.credits + amount,
    lifetimeEarned: state.lifetimeEarned + amount,
    currentRunEarned: state.currentRunEarned + amount,
    lastActiveAt: Date.now(),
  };
}

function maybeTriggerAntiBonus(state, chance, source) {
  if (Math.random() > chance) {
    return state;
  }

  const now = Date.now();
  const pool = [
    {
      id: "virusUntil",
      label: "Virus",
      duration: 20000,
      message: "Virus активовано: клік ослаблено на 20 секунд.",
    },
    {
      id: "ddosUntil",
      label: "DDoS",
      duration: 16000,
      message: "DDoS активовано: магазин апгрейдів заблоковано на 16 секунд.",
    },
    {
      id: "blackoutUntil",
      label: "Blackout",
      duration: 18000,
      message: "Blackout активовано: пасивний дохід зупинено на 18 секунд.",
    },
  ];

  const picked = pool[Math.floor(Math.random() * pool.length)];

  return {
    ...state,
    antiEffects: {
      ...state.antiEffects,
      [picked.id]: now + picked.duration,
    },
    eventLog: appendLog(state.eventLog, `${picked.message} Джерело: ${source}.`),
    lastActiveAt: now,
  };
}

function getSkinPrice(skinId) {
  return SKINS.find((skin) => skin.id === skinId)?.price ?? 0;
}

export function useClickerGame() {
  const [state, setState] = useState(createInitialState);
  const [now, setNow] = useState(Date.now());
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function hydrateState() {
      try {
        const stored = await loadGameState();
        if (!isMounted) {
          return;
        }

        const hydrated = sanitizeStoredState(stored);
        const offlineSeconds = Math.min(
          Math.floor((Date.now() - (hydrated.lastActiveAt || Date.now())) / 1000),
          60 * 60 * 6,
        );

        const offlineIncome = computePassiveIncome(hydrated, Date.now()) * offlineSeconds;

        if (offlineIncome > 0) {
          hydrated.credits += offlineIncome;
          hydrated.lifetimeEarned += offlineIncome;
          hydrated.currentRunEarned += offlineIncome;
          hydrated.eventLog = appendLog(hydrated.eventLog, `Оффлайн дохід: +${offlineIncome} кредитів.`);
        }

        hydrated.lastActiveAt = Date.now();
        setState(hydrated);
      } catch (error) {
        console.error("Не вдалося завантажити стан гри:", error);
      } finally {
        if (isMounted) {
          setReady(true);
        }
      }
    }

    hydrateState();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!ready) {
      return undefined;
    }

    const passiveTimer = window.setInterval(() => {
      setState((current) => {
        const income = computePassiveIncome(current, Date.now());
        if (!income) {
          return current;
        }

        return updateEarnedValues(current, income);
      });
    }, 1000);

    return () => window.clearInterval(passiveTimer);
  }, [ready]);

  useEffect(() => {
    if (!ready) {
      return undefined;
    }

    const timeout = window.setTimeout(() => {
      saveGameState({
        ...state,
        lastActiveAt: Date.now(),
      }).catch((error) => {
        console.error("Не вдалося зберегти стан гри:", error);
      });
    }, 700);

    return () => window.clearTimeout(timeout);
  }, [state, ready]);

  const visibleCombo = getVisibleCombo(state, now);
  const clickValue = computeClickReward(state, now, Math.max(visibleCombo, 1));
  const passiveIncome = computePassiveIncome(state, now);
  const prestigeGain = Math.floor(state.currentRunEarned / 5000);

  const clickCore = () => {
    setState((current) => {
      const currentTime = Date.now();
      const nextCombo = currentTime - current.lastClickAt < 1800 ? current.comboStreak + 1 : 1;
      const crit = Math.random() < getCritChance(current);
      const reward = computeClickReward(current, currentTime, nextCombo) * (crit ? 3 : 1);

      let nextState = updateEarnedValues(
        {
          ...current,
          totalClicks: current.totalClicks + 1,
          comboStreak: nextCombo,
          lastClickAt: currentTime,
        },
        reward,
      );

      if (crit) {
        nextState = {
          ...nextState,
          eventLog: appendLog(nextState.eventLog, `Критичний клік! +${reward} кредитів.`),
        };
      }

      return maybeTriggerAntiBonus(nextState, 0.08, "клік");
    });
  };

  const buyUpgrade = (upgradeId) => {
    setState((current) => {
      const isLocked = current.antiEffects.ddosUntil > Date.now();
      if (isLocked) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, "DDoS блокує магазин апгрейдів."),
        };
      }

      const upgrade = UPGRADE_DEFINITIONS.find((item) => item.id === upgradeId);
      const cost = getUpgradeCost(upgrade.baseCost, current.upgrades[upgradeId]);

      if (current.credits < cost) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, `Недостатньо кредитів для ${upgrade.label}.`),
        };
      }

      return {
        ...current,
        credits: current.credits - cost,
        upgrades: {
          ...current.upgrades,
          [upgradeId]: current.upgrades[upgradeId] + 1,
        },
        eventLog: appendLog(current.eventLog, `Придбано ${upgrade.label}.`),
        lastActiveAt: Date.now(),
      };
    });
  };

  const openCase = () => {
    setState((current) => {
      const caseCost = 180;
      if (current.credits < caseCost) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, "Недостатньо кредитів для відкриття кейса."),
        };
      }

      let nextState = {
        ...current,
        credits: current.credits - caseCost,
        lastActiveAt: Date.now(),
      };

      const roll = Math.random();
      const lockedSkins = SKINS.filter((skin) => !current.unlockedSkins.includes(skin.id) && skin.price > 0);

      if (roll < 0.35) {
        const reward = 220 + Math.floor(Math.random() * 260);
        nextState = updateEarnedValues(nextState, reward);
        nextState.eventLog = appendLog(nextState.eventLog, `Кейс приніс +${reward} кредитів.`);
      } else if (roll < 0.6 && lockedSkins.length) {
        const skin = lockedSkins[Math.floor(Math.random() * lockedSkins.length)];
        nextState = {
          ...nextState,
          unlockedSkins: [...nextState.unlockedSkins, skin.id],
          eventLog: appendLog(nextState.eventLog, `Кейс відкрив новий скін: ${skin.name}.`),
        };
      } else if (roll < 0.85) {
        nextState = {
          ...nextState,
          boosterUntil: Math.max(nextState.boosterUntil, Date.now()) + 20000,
          eventLog: appendLog(nextState.eventLog, "Кейс активував Turbo x2 на 20 секунд."),
        };
      } else {
        nextState = {
          ...nextState,
          duiktcoins: nextState.duiktcoins + 1,
          eventLog: appendLog(nextState.eventLog, "Кейс подарував 1 Duiktcoin."),
        };
      }

      return maybeTriggerAntiBonus(nextState, 0.12, "кейс");
    });
  };

  const spinWheel = () => {
    setState((current) => {
      const currentTime = Date.now();

      if (current.wheelCooldownUntil > currentTime) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, "Колесо ще на cooldown."),
        };
      }

      let nextState = {
        ...current,
        wheelCooldownUntil: currentTime + 45000,
        lastActiveAt: currentTime,
      };

      const roll = Math.random();

      if (roll < 0.3) {
        nextState = updateEarnedValues(nextState, 600);
        nextState.eventLog = appendLog(nextState.eventLog, "Колесо подарувало +600 кредитів.");
      } else if (roll < 0.55) {
        nextState = {
          ...nextState,
          boosterUntil: currentTime + 25000,
          eventLog: appendLog(nextState.eventLog, "Колесо активувало Turbo x2 на 25 секунд."),
        };
      } else if (roll < 0.8) {
        nextState = {
          ...nextState,
          antiEffects: {
            virusUntil: 0,
            ddosUntil: 0,
            blackoutUntil: 0,
          },
          eventLog: appendLog(nextState.eventLog, "Колесо очистило всі антибонуси."),
        };
      } else {
        nextState = {
          ...nextState,
          duiktcoins: nextState.duiktcoins + 2,
          eventLog: appendLog(nextState.eventLog, "Колесо подарувало 2 Duiktcoins."),
        };
      }

      return nextState;
    });
  };

  const buyTurbo = () => {
    setState((current) => {
      const cost = 260;
      if (current.credits < cost) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, "Для Turbo потрібно 260 кредитів."),
        };
      }

      return {
        ...current,
        credits: current.credits - cost,
        boosterUntil: Math.max(current.boosterUntil, Date.now()) + 20000,
        eventLog: appendLog(current.eventLog, "Turbo куплено: x2 дохід на 20 секунд."),
        lastActiveAt: Date.now(),
      };
    });
  };

  const applySkin = (skinId) => {
    setState((current) => {
      if (current.unlockedSkins.includes(skinId)) {
        return {
          ...current,
          selectedSkin: skinId,
          eventLog: appendLog(current.eventLog, `Активовано скін ${skinId}.`),
        };
      }

      const price = getSkinPrice(skinId);
      if (current.credits < price) {
        return {
          ...current,
          eventLog: appendLog(current.eventLog, "Недостатньо кредитів для покупки скіну."),
        };
      }

      return {
        ...current,
        credits: current.credits - price,
        unlockedSkins: [...current.unlockedSkins, skinId],
        selectedSkin: skinId,
        eventLog: appendLog(current.eventLog, `Скін придбано та активовано.`),
        lastActiveAt: Date.now(),
      };
    });
  };

  const prestige = () => {
    setState((current) => {
      const gain = Math.floor(current.currentRunEarned / 5000);
      if (gain < 1) {
        return current;
      }

      return {
        ...createInitialState(),
        duiktcoins: current.duiktcoins + gain,
        lifetimeEarned: current.lifetimeEarned,
        unlockedSkins: current.unlockedSkins,
        selectedSkin: current.selectedSkin,
        eventLog: appendLog([], `Престиж виконано. Отримано ${gain} Duiktcoins.`),
      };
    });
  };

  return {
    ready,
    now,
    state,
    clickValue,
    passiveIncome,
    prestigeGain,
    visibleCombo,
    critChance: getCritChance(state),
    isBoosterActive: state.boosterUntil > now,
    isStoreLocked: state.antiEffects.ddosUntil > now,
    clickCore,
    buyUpgrade,
    openCase,
    spinWheel,
    buyTurbo,
    applySkin,
    prestige,
  };
}

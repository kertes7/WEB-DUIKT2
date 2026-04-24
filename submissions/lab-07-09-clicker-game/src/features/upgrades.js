export const UPGRADE_DEFINITIONS = [
  {
    id: "clickPower",
    label: "Click Power",
    description: "Підвищує кількість кредитів за один натиск.",
    baseCost: 40,
    effect: "+1.4 до базового кліку",
  },
  {
    id: "autoClicker",
    label: "Auto Clicker",
    description: "Додає автоматичний дохід щосекунди.",
    baseCost: 120,
    effect: "+2 кредити/сек",
  },
  {
    id: "passiveIncome",
    label: "Passive Income",
    description: "Посилює фоновий пасивний дохід.",
    baseCost: 180,
    effect: "+4 кредити/сек",
  },
  {
    id: "combo",
    label: "Combo Engine",
    description: "Посилює серії швидких кліків.",
    baseCost: 160,
    effect: "+8% за рівень комбо",
  },
  {
    id: "crit",
    label: "Critical Chance",
    description: "Додає шанс на потрійний критичний клік.",
    baseCost: 220,
    effect: "+8% шансу криту",
  },
];

export function getUpgradeCost(baseCost, level) {
  return Math.floor(baseCost * Math.pow(1.48, level));
}

// Une collection clé/valeur puissante (meilleur que object pour des opérations dynamiques).

const map = new Map<string, number>();
map.set("a", 1);
map.set("b", 2);

console.log(map.get("a")); // 1

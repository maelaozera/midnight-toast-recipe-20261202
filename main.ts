import { mkdirSync, writeFileSync } from "node:fs";

const recipe = `Midnight Honey-Chilli Toast

One thick slice of white bread. Butter one side with 1 tbsp salted butter. Toast butter-side up in a hot dry pan until deep golden and crisp at the edges, about 2 minutes. While it is still steaming, drizzle 1 tsp runny honey in slow zigzags so it pools in the craters. Scatter a pinch of chilli flakes and a pinch of flaky sea salt over the top. The butter melts into the crumb, the honey turns sticky-sweet, the chilli wakes it up with a gentle burn, and the salt makes every bite sing. Eat at once, while the edges are still crackling.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length);

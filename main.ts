import { mkdirSync, writeFileSync } from "node:fs";

function buildRecipe(): string {
  return `Midnight Honey-Chilli Toast

One thick slice of white bread. Butter one side with 1 tbsp salted butter. Toast butter-side up in a hot dry pan until deep golden and crisp at the edges, about 2 minutes. While it is still steaming, drizzle 1 tsp runny honey in slow zigzags so it pools in the craters. Scatter a pinch of chilli flakes and a pinch of flaky sea salt over the top. The butter melts into the crumb, the honey turns sticky-sweet, the chilli wakes it up with a gentle burn, and the salt makes every bite sing. Eat at once, while the edges are still crackling.`;
}

const recipe = buildRecipe();

function validateRecipe(text: string): void {
  if (text.length < 1 || text.length > 600) {
    console.error(`Recipe must be 1-600 characters, got ${text.length}.`);
    process.exit(1);
  }
  if (/[^\x00-\x7F]/.test(text)) {
    console.error("Recipe must contain ASCII characters only.");
    process.exit(1);
  }
  if (text.trim().length === 0) {
    console.error("Recipe must not be blank.");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
validateRecipe(recipe);
writeFileSync("/output/entry.txt", recipe, "utf8");
console.log(recipe.length);

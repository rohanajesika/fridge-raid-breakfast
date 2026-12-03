import { mkdirSync, writeFileSync } from "node:fs";

// Fridge Raid Breakfast: The $5 Student Recipe Contest
// Writes one complete 10-minute, high-protein student breakfast recipe
// to /output/entry.txt (gate: UTF-8 text, 1-1000 characters).
const recipe = `THE GOLDEN FRIDGE-RAID STACK
Crispy oat-egg pancake, molten cheese middle, cool yogurt on top. Serves 1, 10 min, one pan, ~49g protein.

Ingredients
3 eggs
40g oats
150g Greek yogurt
30g cheddar, grated
80g frozen spinach
1 thick slice bread
1 tsp oil or butter
1/2 tsp smoked paprika, salt and pepper, hot sauce to taste

1. Min 0-2: Whisk eggs, 100g yogurt, oats, paprika and salt in a mug; rest 1 minute while the pan heats.
2. Min 2-3: Oil in a pan on medium. Tip in the spinach from frozen; stir 1 minute until thawed and the pan is dry.
3. Min 3-6: Pour batter over the spinach, scatter cheddar on top. Cook 3 minutes, untouched, until golden and crisp underneath.
4. Min 6-8: Slide onto a plate, flip back in - one move - cook 2 minutes more until set and the cheese runs.
5. Min 8-10: Toast the bread in the same pan. Stack the pancake on it, dollop the rest of the yogurt over, hot sauce on top.

Protein ~49g per serving: eggs 18g + yogurt 15g + cheddar 7g + oats 5g + bread 4g.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");

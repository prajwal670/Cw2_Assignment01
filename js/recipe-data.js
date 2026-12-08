/* js/recipe-data.js – the recipe list used by plan-suggestions.js.

   Each recipe has:
   id      – unique name used in links (recipes.html#id)
   name    – dish name shown on the page
   type    – Breakfast, Lunch, Dinner or Snack
   cuisine – English, Indian or Nepali
   diet    – the strictest diet it fits: 'vegan', 'vegetarian' or 'all' (contains meat/fish)
   goals   – which goals it suits: 'lose', 'maintain', 'gain'
   time    – minutes to make
   kcal    – approximate calories per portion
   image   – optional picture path (a coloured tile is shown if there is none) */

var RECIPES = [
  // ---------- English ----------
  { id: 'porridge-berries',   name: 'Porridge with berries',        type: 'Breakfast', cuisine: 'English', diet: 'vegan',      goals: ['lose', 'maintain'],         time: 10, kcal: 320 },
  { id: 'peanut-butter-toast',name: 'Peanut butter and banana toast',type: 'Breakfast', cuisine: 'English', diet: 'vegan',      goals: ['maintain', 'gain'],         time: 5,  kcal: 450 },
  { id: 'scrambled-eggs',     name: 'Scrambled eggs on wholemeal toast', type: 'Breakfast', cuisine: 'English', diet: 'vegetarian', goals: ['lose', 'maintain', 'gain'], time: 10, kcal: 380 },
  { id: 'jacket-potato-beans',name: 'Jacket potato with beans',     type: 'Lunch',     cuisine: 'English', diet: 'vegan',      goals: ['maintain', 'gain'],         time: 15, kcal: 480 },
  { id: 'chicken-salad',      name: 'Grilled chicken salad',        type: 'Lunch',     cuisine: 'English', diet: 'all',        goals: ['lose', 'maintain'],         time: 20, kcal: 400 },
  { id: 'veg-soup',           name: 'Vegetable and lentil soup',    type: 'Lunch',     cuisine: 'English', diet: 'vegan',      goals: ['lose', 'maintain'],         time: 30, kcal: 330 },
  { id: 'baked-salmon',       name: 'Baked salmon with veg',        type: 'Dinner',    cuisine: 'English', diet: 'all',        goals: ['lose', 'maintain', 'gain'], time: 25, kcal: 520 },
  { id: 'veg-shepherds-pie',  name: 'Lentil shepherd\'s pie',       type: 'Dinner',    cuisine: 'English', diet: 'vegan',      goals: ['maintain', 'gain'],         time: 45, kcal: 560 },
  { id: 'cheese-pasta-bake',  name: 'Vegetable pasta bake',         type: 'Dinner',    cuisine: 'English', diet: 'vegetarian', goals: ['gain'],                     time: 35, kcal: 680 },
  { id: 'apple-nuts',         name: 'Apple with almonds',           type: 'Snack',     cuisine: 'English', diet: 'vegan',      goals: ['lose', 'maintain'],         time: 2,  kcal: 180 },
  { id: 'yoghurt-granola',    name: 'Greek yoghurt with granola',   type: 'Snack',     cuisine: 'English', diet: 'vegetarian', goals: ['maintain', 'gain'],         time: 3,  kcal: 280 },

  // ---------- Indian ----------
  { id: 'vegetable-poha',     name: 'Vegetable poha',               type: 'Breakfast', cuisine: 'Indian',  diet: 'vegan',      goals: ['lose', 'maintain'],         time: 15, kcal: 300 },
  { id: 'moong-chilla',       name: 'Moong dal chilla',             type: 'Breakfast', cuisine: 'Indian',  diet: 'vegan',      goals: ['lose', 'maintain', 'gain'], time: 20, kcal: 290 },
  { id: 'paneer-paratha',     name: 'Paneer paratha with dahi',     type: 'Breakfast', cuisine: 'Indian',  diet: 'vegetarian', goals: ['gain'],                     time: 25, kcal: 560 },
  { id: 'chana-masala',       name: 'Chana masala with rice',       type: 'Lunch',     cuisine: 'Indian',  diet: 'vegan',      goals: ['maintain', 'gain'],         time: 35, kcal: 540 },
  { id: 'rajma-bowl',         name: 'Rajma with brown rice',        type: 'Lunch',     cuisine: 'Indian',  diet: 'vegan',      goals: ['lose', 'maintain'],         time: 40, kcal: 450 },
  { id: 'tandoori-chicken',   name: 'Tandoori chicken with salad',  type: 'Lunch',     cuisine: 'Indian',  diet: 'all',        goals: ['lose', 'maintain', 'gain'], time: 40, kcal: 420 },
  { id: 'palak-tofu',         name: 'Palak tofu with roti',         type: 'Dinner',    cuisine: 'Indian',  diet: 'vegan',      goals: ['lose', 'maintain'],         time: 30, kcal: 410 },
  { id: 'paneer-tikka',       name: 'Paneer tikka masala with rice',type: 'Dinner',    cuisine: 'Indian',  diet: 'vegetarian', goals: ['maintain', 'gain'],         time: 40, kcal: 640 },
  { id: 'fish-curry',         name: 'Light fish curry',             type: 'Dinner',    cuisine: 'Indian',  diet: 'all',        goals: ['lose', 'maintain'],         time: 35, kcal: 430 },
  { id: 'roasted-chana',      name: 'Roasted chana',                type: 'Snack',     cuisine: 'Indian',  diet: 'vegan',      goals: ['lose', 'maintain'],         time: 2,  kcal: 160 },
  { id: 'mango-lassi',        name: 'Mango lassi',                  type: 'Snack',     cuisine: 'Indian',  diet: 'vegetarian', goals: ['gain'],                     time: 5,  kcal: 300 },

  // ---------- Nepali ----------
  { id: 'sel-roti-chiya',     name: 'Sel roti with chiya',          type: 'Breakfast', cuisine: 'Nepali',  diet: 'vegetarian', goals: ['maintain', 'gain'],         time: 30, kcal: 420 },
  { id: 'chiura-tarkari',     name: 'Chiura with aloo tarkari',     type: 'Breakfast', cuisine: 'Nepali',  diet: 'vegan',      goals: ['lose', 'maintain', 'gain'], time: 15, kcal: 340 },
  { id: 'dal-bhat',           name: 'Dal bhat tarkari',             type: 'Lunch',     cuisine: 'Nepali',  diet: 'vegan',      goals: ['lose', 'maintain', 'gain'], time: 45, kcal: 520 },
  { id: 'chicken-thukpa',     name: 'Chicken thukpa',               type: 'Lunch',     cuisine: 'Nepali',  diet: 'all',        goals: ['lose', 'maintain'],         time: 35, kcal: 430 },
  { id: 'veg-momo',           name: 'Steamed veg momo',             type: 'Dinner',    cuisine: 'Nepali',  diet: 'vegan',      goals: ['lose', 'maintain'],         time: 50, kcal: 380 },
  { id: 'chicken-momo',       name: 'Chicken momo with achar',      type: 'Dinner',    cuisine: 'Nepali',  diet: 'all',        goals: ['maintain', 'gain'],         time: 50, kcal: 520 },
  { id: 'kwati',              name: 'Kwati (mixed bean soup)',      type: 'Dinner',    cuisine: 'Nepali',  diet: 'vegan',      goals: ['lose', 'maintain', 'gain'], time: 60, kcal: 390 },
  { id: 'aloo-sadeko',        name: 'Aloo sadeko',                  type: 'Snack',     cuisine: 'Nepali',  diet: 'vegan',      goals: ['maintain', 'gain'],         time: 15, kcal: 220 },
  { id: 'bhatmas-sadeko',     name: 'Bhatmas sadeko',               type: 'Snack',     cuisine: 'Nepali',  diet: 'vegan',      goals: ['lose', 'maintain', 'gain'], time: 10, kcal: 200 }
];

// Find one recipe by its id (returns null if it doesn't exist)
function findRecipe(id) {
  for (var i = 0; i < RECIPES.length; i++) {
    if (RECIPES[i].id === id) return RECIPES[i];
  }
  return null;
}
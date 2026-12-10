# DealQuest — PC Game Deals

A small responsive deals browser built with plain HTML, CSS and JavaScript for the Silvertree Education Developer Accelerator entry assessment.

## Run locally
1. Download/extract the project folder.
2. Open `index.html` in a modern browser (no build tools or server required).
3. Search by title and toggle **On sale only** to filter the cards.
4. Open Developer Tools → Console to see Part A sample outputs.

## Files
- `index.html`: semantic page layout and controls
- `styles.css`: responsive styling
- `script.js`: fixed dataset, Part A functions, filtering and rendering
- `deals.json`: copy of the brief's dataset (the app currently keeps its dataset in `script.js` to avoid needing a local server to fetch JSON)

## Part A functions
- `getOnSaleGames(games)`: filters where salePrice < normalPrice.
- `getDiscountPercent(game)`: computes rounded whole-number percentage discount.
- `getCheapestGame(games)`: compares effective current prices.
- `searchGames(games, word)`: case-insensitive substring match.

## Assumptions
1. A game is on sale strictly when salePrice is less than normalPrice, as stated in the brief.
2. Current price is salePrice on sale and normalPrice otherwise.
3. Percentage discounts are rounded to the nearest whole number with JavaScript `Math.round`.
4. Empty search returns all titles because every string includes the empty substring.
5. Dataset prices are in South African Rand (R), as supplied by the exercise.
6. The visual cover tiles are illustrative generated CSS treatments, not actual game artwork or endorsements.
7. The assessment asks for fixed data; no live API calls are made.

## Part D — Reflection (edit this to reflect your actual experience)
### Setup
I kept the project dependency-free. To run it, I extract the folder and open `index.html` in a browser. The JavaScript is loaded directly by the page, so no package installation or build command is needed.

### Choices
I used plain HTML, CSS and JavaScript because the brief explicitly permits them and they make the underlying logic easy to inspect. I represented each deal as an object in an array and separated reusable calculations (sale status, current price, discount, search and cheapest deal) from rendering. This makes the logic easier to test and explain. I added responsive cards, a search field and a sale-only checkbox as optional stretch goals.

### Obstacles
One important edge case is that games whose sale price equals normal price are not discounted. I handled this with a strict less-than comparison and display their regular price without a sale badge. The current-price helper also ensures the cheapest-game calculation does not mistakenly treat a non-sale game's salePrice as a discount.

### Resources
I consulted the supplied assessment brief and used AI assistance to scaffold and review the structure and JavaScript. I would disclose any additional documentation or resources I personally consult before submitting.

### Time
Replace this with the actual time you spent reviewing, building, testing and understanding the solution.

### Next time
With another day, I would add unit tests, improve accessibility checks, separate data loading cleanly, and optionally integrate the CheapShark endpoint behind loading/error states. I would also validate API response fields and avoid assuming every returned deal has a usable price.

## Honest submission checklist
- Read and understand each function; be prepared to explain `filter`, `reduce`, `includes`, `toLowerCase`, and template literals.
- Test search, no-results, and sale-only combinations.
- Update the reflection's resources and time to accurately describe your own work.
- Submit source code, this write-up, and assumptions (included above).

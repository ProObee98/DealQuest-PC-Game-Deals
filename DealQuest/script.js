// Fixed assessment data. Current price is salePrice when discounted, otherwise normalPrice.
const deals = [
  { id: 1, title: "Hollow Knight", normalPrice: 14.99, salePrice: 7.49, store: "Steam" },
  { id: 2, title: "Stardew Valley", normalPrice: 13.99, salePrice: 13.99, store: "GOG" },
  { id: 3, title: "Celeste", normalPrice: 19.99, salePrice: 4.99, store: "Steam" },
  { id: 4, title: "Hades", normalPrice: 24.99, salePrice: 12.49, store: "Epic Games" },
  { id: 5, title: "Portal 2", normalPrice: 9.99, salePrice: 0.99, store: "Steam" },
  { id: 6, title: "Terraria", normalPrice: 9.99, salePrice: 9.99, store: "GOG" },
  { id: 7, title: "Disco Elysium", normalPrice: 39.99, salePrice: 9.99, store: "GOG" },
  { id: 8, title: "Cuphead", normalPrice: 19.99, salePrice: 14.99, store: "Steam" }
];

const isOnSale = game => game.salePrice < game.normalPrice;
const currentPrice = game => isOnSale(game) ? game.salePrice : game.normalPrice;
const getOnSaleGames = games => games.filter(isOnSale);
const getDiscountPercent = game => Math.round((game.normalPrice - game.salePrice) / game.normalPrice * 100);
const getCheapestGame = games => games.reduce((cheapest, game) =>
  currentPrice(game) < currentPrice(cheapest) ? game : cheapest);
const searchGames = (games, word) => games.filter(game =>
  game.title.toLowerCase().includes(word.trim().toLowerCase()));

const money = amount => `R${amount.toFixed(2)}`;
const symbols = ["✦", "⌁", "◈", "▲", "⬡", "✧", "◎", "✹"];
const palette = ["#304b3a","#536b83","#71533e","#5d4b76","#344f63","#64743f","#7a4c49","#3d665f"];
const grid = document.querySelector("#game-grid");
const searchInput = document.querySelector("#search");
const saleOnly = document.querySelector("#sale-only");

function renderGames() {
  const searched = searchGames(deals, searchInput.value);
  const visible = saleOnly.checked ? getOnSaleGames(searched) : searched;
  grid.innerHTML = visible.map(game => {
    const sale = isOnSale(game);
    return `<article class="game-card">
      <div class="cover" style="background:${palette[game.id-1]}"><span class="symbol">${symbols[game.id-1]}</span>
      ${sale ? `<span class="badge">ON SALE · ${getDiscountPercent(game)}% OFF</span>` : ""}
      <span class="number">GAME / ${String(game.id).padStart(2,"0")}</span></div>
      <div class="card-body"><span class="store">${game.store}</span><h3>${game.title}</h3>
      ${sale ? `<div class="prices"><span class="current">${money(game.salePrice)}</span><span class="old">${money(game.normalPrice)}</span><span class="discount">-${getDiscountPercent(game)}%</span></div>`
      : `<div class="prices"><span class="current">${money(game.normalPrice)}</span><span class="not-sale">Regular price</span></div>`}
      </div></article>`;
  }).join("");
  document.querySelector("#empty").hidden = visible.length !== 0;
}
document.querySelector("#deal-count").textContent = getOnSaleGames(deals).length;
document.querySelector("#saving-total").textContent = money(getOnSaleGames(deals).reduce((sum,g)=>sum+g.normalPrice-g.salePrice,0));
searchInput.addEventListener("input", renderGames);
saleOnly.addEventListener("change", renderGames);
renderGames();

// Part A quick console checks (also useful to explain in a walkthrough).
console.log("On sale:", getOnSaleGames(deals).map(g=>g.title));
console.log("Portal 2 discount:", getDiscountPercent(deals[4]), "%");
console.log("Cheapest:", getCheapestGame(deals).title);
console.log('Search "hol":', searchGames(deals,"hol").map(g=>g.title));

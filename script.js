
let currentMeal;
let currentTab = "ingredients";

function get(id) {
  return document.getElementById(id);
}

function getRandomMeal() {
  const others = meals.filter(function (meal) { return meal !== currentMeal; });
  return others[Math.floor(Math.random() * others.length)];
}

function showMeal() {
  currentMeal = getRandomMeal();
  const meal = currentMeal;

  ["name", "description", "difficulty", "cuisine", "emoji"].forEach(function (key) {
    get(key).textContent = meal[key];
  });

  get("image").hidden = false;
  get("image").src = meal.image;
  get("image").alt = meal.name;

  get("rating").textContent = "⭐ " + meal.rating + " (" + meal.reviews + " reviews)";
  get("stats").innerHTML =
    "<div>🕒<br>Prep Time<br><b>" + meal.prepTime + " min</b></div>" +
    "<div>🔥<br>Cook Time<br><b>" + meal.cookTime + " min</b></div>" +
    "<div>👥<br>Servings<br><b>" + meal.servings + " people</b></div>";

  get("warning").hidden = meal.prepTime + meal.cookTime <= 45;
  showTab("ingredients");
}


function showTab(tab) {
  currentTab = tab;
  get("content").innerHTML = currentMeal[tab]
    .map(function (item) { return "<li>" + item + "</li>"; })
    .join("");

  document.querySelectorAll("nav button").forEach(function (button) {
    button.classList.toggle("active", button.dataset.tab === currentTab);
  });
}

document.querySelectorAll("nav button").forEach(function (button) {
  button.onclick = function () { showTab(button.dataset.tab); };
});
get("newMeal").onclick = showMeal;

get("image").onerror = function () { get("image").hidden = true; };

showMeal();

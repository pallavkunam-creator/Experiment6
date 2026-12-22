const loadButton = document.getElementById("loadBtn");
const restaurantList = document.getElementById("restaurantList");
const message = document.getElementById("message");
async function loadRestaurants() {
  message.textContent = "Loading restaurants...";
  restaurantList.innerHTML = "";
  try {
    const response = await fetch("restaurants.json");
    // fetch does not reject automatically for HTTP errors (like 404).
    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
    const restaurants = await response.json();
    restaurants.forEach((restaurant) => {
      const card = document.createElement("article");
      card.className = "restaurant-card";
      const name = document.createElement("h3");
      name.textContent = restaurant.name;
      const category = document.createElement("p");
      category.textContent = `Food category: ${restaurant.category}`;
      const location = document.createElement("p");
      location.textContent = `Location: ${restaurant.location}`;
      card.append(name, category, location);
      restaurantList.appendChild(card);
    });
    message.textContent = `${restaurants.length} restaurants loaded successfully.`;
  } catch (error) {
    message.textContent = "Unable to load restaurants. Please try again.";
    console.error("Error loading restaurants:", error);
  }
}
loadButton.addEventListener("click", loadRestaurants);
const container = document.getElementById("mealsContainer");
const categorySelect = document.getElementById("categorySelect");

fetch("https://www.themealdb.com/api/json/v1/1/categories.php")
    .then(res => res.json())
    .then(data => {
        data.categories.forEach(cat => {
            const opt = document.createElement("option");
            opt.value = cat.strCategory;
            opt.textContent = cat.strCategory;
            categorySelect.appendChild(opt);
        });
    });


function displayMeals(meals) {
    container.innerHTML = "";

    if (!meals) {
        container.innerHTML = "<h5 class='text-center'>No meals found</h5>";
        return;
    }

    meals.forEach(meal => {
        container.innerHTML += `
            <div class="col-md-3 mb-3">
                <div class="card">
                    <img src="${meal.strMealThumb}" class="card-img-top">
                    <div class="card-body">
                        <h6>${meal.strMeal}</h6>
                        <button class="btn btn-sm btn-info" onclick="getMealDetails('${meal.idMeal}')">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        `;
    });
}


function commonSearch() {
    const name = document.getElementById("mealName").value.trim();
    const letter = document.getElementById("firstLetter").value.trim();
    const category = categorySelect.value;
    const area = document.getElementById("areaSelect").value;

    if (!name && !letter && !category && !area) {
        alert("Please enter at least one search value");
        return;
    }

    if (name) {
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`)
            .then(res => res.json())
            .then(data => applyExtraFilters(data.meals, category, area));
    }
    else if (letter) {
        fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`)
            .then(res => res.json())
            .then(data => applyExtraFilters(data.meals, category, area));
    }
    else if (category) {
        fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
            .then(res => res.json())
            .then(data => applyExtraFilters(data.meals, null, area));
    }
    else if (area) {
        fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`)
            .then(res => res.json())
            .then(data => displayMeals(data.meals));
    }
}


function applyExtraFilters(meals, category, area) {
    if (!meals) {
        displayMeals(null);
        return;
    }

    let filtered = meals;

    if (category) {
        filtered = filtered.filter(m => m.strCategory === category);
    }

    if (area) {
        filtered = filtered.filter(m => m.strArea === area);
    }

    displayMeals(filtered);
}


function getMealDetails(id) {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
        .then(res => res.json())
        .then(data => showMealDetails(data.meals[0]));
}

function showMealDetails(meal) {
    let ingredients = "";
    for (let i = 1; i <= 20; i++) {
        if (meal[`strIngredient${i}`]) {
            ingredients += `<li>${meal[`strIngredient${i}`]} - ${meal[`strMeasure${i}`]}</li>`;
        }
    }

    document.getElementById("mealDetails").innerHTML = `
        <h3>${meal.strMeal}</h3>
        <img src="${meal.strMealThumb}" class="img-fluid mb-3">
        <h5>Ingredients</h5>
        <ul>${ingredients}</ul>
        <h5>Instructions</h5>
        <p>${meal.strInstructions}</p>
    `;

    new bootstrap.Modal(document.getElementById("mealModal")).show();
}
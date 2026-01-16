const addBtn = document.querySelector("#addBtn");
const recipesContainer = document.querySelector(".recipesContainer");
const titleFilterBtn = document.querySelector("#titleFilterBtn");
const titleFilter = document.querySelector("#titleFilter");
const cuisineFilterBtn = document.querySelector("#cuisineFilterBtn");
const cuisineFilter = document.querySelector("#cuisineFilter");

let recipes = loadRecipes();

if(!recipes){
    recipes = [];
}


// main

document.addEventListener("DOMContentLoaded", function(){
    renderRecipes();
    addBtn.addEventListener("click", (e)=>{handleAddClick(e)});
    titleFilterBtn.addEventListener("click", (e)=>{handletitleFilter(e)});
    cuisineFilterBtn.addEventListener("click", (e)=>{handleCuisineFilter(e)});
})


// functions


// filter cards

function handleCuisineFilter(e){
    let word = cuisineFilter.value;
    const filtered = recipes.filter(rec => rec.cuisine === word);
    renderFilteredCards(filtered);
    titleFilter.value = '';
}

function handletitleFilter(e){
    let word = titleFilter.value;
    const filtered = recipes.filter(rec => rec.title === word);
    renderFilteredCards(filtered);
    titleFilter.value = '';
}

function renderFilteredCards(obj){
     recipesContainer.innerHTML = '';
     obj.forEach(rec => {
        recipesContainer.innerHTML += `
            <div class="col-md-6 col-xl-4">
                    <div class="bg-secondary-subtle px-4 py-4 rounded rounded-4 shadow user-select-none h-100 d-flex flex-column justify-content-between">
                       <div class="d-flex flex-column justify-content-between">
                            <h2 class="fs-3 text-primary fw-bold text-center mb-5">${rec.title.charAt(0).toUpperCase() + rec.title.slice(1)}</h2>
                            <div class="mt-3">
                                <h2 class="fs-4 text-secondary">Ingridients required</h2>
                                <p>${rec.ingridients}</p>
                            </div>
                            <div class="mt-3">
                                <h2 class="fs-4 text-secondary">Instructions</h2>
                                <p>${rec.instructions}</p>
                            </div>
                            <div>
                                <p class="text-secondary fw-bold">${rec.cuisine} Cuisine</p>
                            </div>
                       </div>
                       <div>
                            <button class="btn-primary btn" id="editBtn" onClick=editRecipe(${rec.id})>Edit</button>
                            <button class="btn-danger btn" id="delBtn" onClick=deleteRecipe(${rec.id})>Delete</button>
                       </div>
                    </div>
                </div>
        `
    })
}


// add cards

function handleAddClick(e){
    const editId = parseInt(JSON.parse(localStorage.getItem("edit")));
    if(editId){
        deleteRecipe(editId);
        addBtn.innerHTML = "Add";
    }
    e.preventDefault();
    const {title, ingridients, instructions, cuisine} = getFormData();
    recipes.push({id: Date.now(), title, ingridients, instructions, cuisine});
    renderRecipes();
    saveRecipes();
    clearInputFields();
}

function getFormData(){
    const title = document.querySelector("#title").value;
    const ingridients = document.querySelector("#ingr").value;
    const instructions = document.querySelector("#instructions").value;
    const cuisine = document.querySelector("#cuisine").value;

    return {title, ingridients, instructions, cuisine};
}

function renderRecipes(){
    recipesContainer.innerHTML = '';
    recipes.forEach(rec => {
        recipesContainer.innerHTML += `
            <div class="col-md-6 col-xl-4">
                    <div class="bg-secondary-subtle px-4 py-4 rounded rounded-4 shadow user-select-none h-100 d-flex flex-column justify-content-between">
                       <div class="d-flex flex-column justify-content-between">
                            <h2 class="fs-3 text-primary fw-bold text-center mb-5">${rec.title.charAt(0).toUpperCase() + rec.title.slice(1)}</h2>
                            <div class="mt-3">
                                <h2 class="fs-4 text-secondary">Ingridients required</h2>
                                <p>${rec.ingridients}</p>
                            </div>
                            <div class="mt-3">
                                <h2 class="fs-4 text-secondary">Instructions</h2>
                                <p>${rec.instructions}</p>
                            </div>
                            <div>
                                <p class="text-secondary fw-bold">${rec.cuisine} Cuisine</p>
                            </div>
                       </div>
                       <div>
                            <button class="btn-primary btn" id="editBtn" onClick=editRecipe(${rec.id})>Edit</button>
                            <button class="btn-danger btn" id="delBtn" onClick=deleteRecipe(${rec.id})>Delete</button>
                       </div>
                    </div>
                </div>
        `
    })
}

function deleteRecipe(id){
    console.log("test")
    recipes = recipes.filter(rec => rec.id !== id);
    renderRecipes();
}

function editRecipe(id){
    const recipe = recipes.find(rec=> rec.id === id)
    localStorage.setItem("edit", JSON.stringify(id));
    setInputFields(recipe);
    addBtn.innerHTML = "Edit";
}

function setInputFields(recipeObj){
    const {title, ingridients, instructions, cuisine} = getInputFields();
    title.value = recipeObj.title;
    ingridients.value = recipeObj.ingridients;
    instructions.value = recipeObj.instructions;
    cuisine.value = recipeObj.cuisine;
}

function getInputFields(){
    const title = document.querySelector("#title");
    const ingridients = document.querySelector("#ingr");
    const instructions = document.querySelector("#instructions");
    const cuisine = document.querySelector("#cuisine");

    return {title, ingridients, instructions, cuisine};
}

function clearInputFields(){
    const {title, ingridients, instructions, cuisine} = getInputFields();
    title.value = '';
    ingridients.value = '';
    instructions.value = '';
    cuisine.value = '';
}

function saveRecipes(){
    localStorage.setItem("recipes", JSON.stringify(recipes));
}

function loadRecipes(){
    return JSON.parse(localStorage.getItem("recipes"));
}
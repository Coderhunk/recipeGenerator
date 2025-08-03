const searchBox = document.querySelector(`.searchBox`)
const searchBtn = document.querySelector(`.searchBtn`)
const recipeContainer = document.querySelector(`.recipe-container`)
const recipeDetailsContent = document.querySelector(`.recipe-detail-content`)
const recipeCloseBtn = document.querySelector(`.recipe-close-btn`)


const fetchRecipes = async (query)=>{
    recipeContainer.innerHTML="<h2>Fetching recpe...</h2>";
    const data = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`)
    const res = await data.json();

    recipeContainer.innerHTML="";

    res.meals.forEach(meal =>{
        const recipeDiv = document.createElement(`div`)
        recipeDiv.classList.add(`recipe`)
        recipeDiv.innerHTML = `
        <img src="${meal.strMealThumb}">
        <h3>${meal.strMeal}</h3>
        <p><span>${meal.strArea}</span>Dish</p>
        <p><span>${meal.strCategory}</span></p>`

        const button = document.createElement(`button`)
        button.textContent = "View Recipe";
        recipeDiv.appendChild(button)

        // Adding event listener to recipe button
        button.addEventListener("click",()=>{
            openRecipePopUp(meal);
        })

        recipeContainer.appendChild(recipeDiv);
         const h3 = recipeDiv.querySelector("h3");
    const pTags = recipeDiv.querySelectorAll("p");

    h3.style.color = "black"; // change this to any color you want
    pTags.forEach(p => {
        p.style.color = "grey"; // or any other color
    })
    // console.log(res.meals[0])
})}



// function to fetch ingidients and measurement
const fetchIngredients = (meal) =>{
    console.log(meal);
    let ingredientsList = "";
    for(let i=1; i<=20 ; i++){
        const ingredient = meal[`strIngredient${i}`]
        if(ingredient){
            const measure = meal[`strMeasure${i}`]
            ingredientsList += `<li>${measure} ${ingredient}</li>`
        }else{
            break;
        }
    }
    return ingredientsList;

}




const openRecipePopUp=(meal)=>{
    recipeDetailsContent.innerHTML =`
    <h2 class="recipeName">${meal.strMeal}</h2>
    <h3>Ingridients:</h3>
    <ul class="ingredientList">${fetchIngredients(meal)}</ul>
    <div>
        <h3>Instructions:</h3>
        <p class="recipeInstructions">${meal.strInstructions}</p>
    </div>
    ` 
    
    recipeDetailsContent.parentElement.style.display="block";

}

recipeCloseBtn.addEventListener("click",()=>{
    recipeDetailsContent.parentElement.style.display="none"
})


searchBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    const searchInput = searchBox.value.trim();
    fetchRecipes(searchInput);
    // console.log("btn clicked");
})
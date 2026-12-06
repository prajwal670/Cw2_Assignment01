document.addEventListener("DOMContentLoaded",()=>{
 const search=document.getElementById("recipeSearch");if(!search)return;
 const cards=document.querySelectorAll(".recipe-item"),empty=document.getElementById("noRecipes");
 search.addEventListener("input",()=>{let count=0;const q=search.value.trim().toLowerCase();cards.forEach(card=>{const match=(card.dataset.search+" "+card.textContent).toLowerCase().includes(q);card.classList.toggle("d-none",!match);if(match)count++;});empty.classList.toggle("d-none",count>0);});
});
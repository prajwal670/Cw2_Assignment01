document.addEventListener("DOMContentLoaded",()=>{
 const form=document.getElementById("foodForm"),list=document.getElementById("foodList");if(!form||!list)return;
 const nameEl=document.getElementById("foodName"),calEl=document.getElementById("foodCalories"),typeEl=document.getElementById("foodType");
 let foods=[];try{const saved=JSON.parse(localStorage.getItem("nutriplanFoodLog")||"[]");if(Array.isArray(saved))foods=saved;}catch(e){}
 function save(){try{localStorage.setItem("nutriplanFoodLog",JSON.stringify(foods));}catch(e){}}
 function render(){
  list.replaceChildren();const total=foods.reduce((s,f)=>s+Number(f.calories),0);document.getElementById("totalCalories").textContent=total.toLocaleString();
  const pct=Math.min(total/2000*100,100),bar=document.getElementById("calorieProgress");bar.style.width=pct+"%";bar.setAttribute("aria-valuenow",Math.round(pct));document.getElementById("progressText").textContent=Math.round(pct)+"% of a 2,000 kcal reference";
  document.getElementById("clearFoods").classList.toggle("d-none",!foods.length);
  if(!foods.length){const empty=document.createElement("div");empty.className="empty-state";empty.textContent="🍽️ Your food diary is empty. Add your first food to get started.";list.append(empty);return;}
  foods.forEach(food=>{const row=document.createElement("div");row.className="food-row";const info=document.createElement("div"),name=document.createElement("strong"),type=document.createElement("small");name.textContent=food.name;type.textContent=food.type;info.append(name,type);
   const right=document.createElement("div");right.className="food-row-right";const kcal=document.createElement("span");kcal.textContent=Number(food.calories).toLocaleString()+" kcal";
   const remove=document.createElement("button");remove.type="button";remove.className="remove-food";remove.textContent="×";remove.setAttribute("aria-label","Remove "+food.name);remove.addEventListener("click",()=>{foods=foods.filter(x=>x.id!==food.id);save();render();showToast("Food removed.");});right.append(kcal,remove);row.append(info,right);list.append(row);});
 }
 form.addEventListener("submit",e=>{e.preventDefault();if(!form.checkValidity()){form.classList.add("was-validated");return;}
 foods.push({id:Date.now()+"-"+Math.random(),name:nameEl.value.trim(),calories:+calEl.value,type:typeEl.value});save();render();form.reset();form.classList.remove("was-validated");showToast("Food added to your diary.");});
 document.getElementById("clearFoods").addEventListener("click",()=>{foods=[];save();render();showToast("Food diary cleared.");});render();
});
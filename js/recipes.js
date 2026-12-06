$(function(){
 const $search=$("#recipeSearch");if(!$search.length)return;
 const $cards=$(".recipe-item"),$empty=$("#noRecipes");
 $search.on("input",function(){
  let count=0;const q=$(this).val().trim().toLowerCase();
  $cards.each(function(){
   const match=(($(this).data("search")||"")+" "+$(this).text()).toLowerCase().includes(q);
   $(this).toggleClass("d-none",!match);if(match)count++;
  });
  $empty.toggleClass("d-none",count>0);
 });
});

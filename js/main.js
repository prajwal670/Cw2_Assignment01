document.addEventListener("DOMContentLoaded",()=>{
  document.querySelectorAll(".year").forEach(el=>el.textContent=new Date().getFullYear());
  const date=document.getElementById("todayDate");
  if(date)date.textContent=new Date().toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"});
  document.querySelectorAll("#mainNav .nav-link").forEach(link=>link.addEventListener("click",()=>{
    const nav=document.getElementById("mainNav");
    if(nav&&nav.classList.contains("show")&&window.bootstrap)bootstrap.Collapse.getOrCreateInstance(nav).hide();
  }));
});
function showToast(message){
  const toastEl=document.getElementById("siteToast"),messageEl=document.getElementById("toastMessage");
  if(!toastEl||!messageEl||!window.bootstrap)return;
  messageEl.textContent=message;bootstrap.Toast.getOrCreateInstance(toastEl,{delay:2500}).show();
}
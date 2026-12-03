document.getElementById("yr").textContent=new Date().getFullYear();
document.getElementById("theme").addEventListener("click",function(){
  var r=document.documentElement,c=r.getAttribute("data-theme");
  if(!c)c=matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light";
  var n=c==="dark"?"light":"dark";r.setAttribute("data-theme",n);
  try{localStorage.setItem("theme",n)}catch(e){}
});

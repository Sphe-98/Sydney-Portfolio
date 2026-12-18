const menuButton=document.querySelector(".menu");
const links=document.querySelector(".links");
menuButton.addEventListener("click",()=>{const open=links.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.setAttribute("aria-label",open?"Close menu":"Open menu");});
document.querySelectorAll(".links a").forEach(a=>a.addEventListener("click",()=>{links.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));
document.getElementById("year").textContent=new Date().getFullYear();
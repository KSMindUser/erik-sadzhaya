"use strict";
const root=document.documentElement, theme=document.querySelector(".theme");
function setTheme(mode) { root.dataset.theme=mode; theme.setAttribute("aria-pressed",String(mode==="dark")); theme.querySelector("span").textContent=mode==="dark"?"☀":"◐"; }
setTheme(root.dataset.theme);
theme.addEventListener("click",()=>{const mode=root.dataset.theme==="dark"?"light":"dark";setTheme(mode);try{localStorage.setItem("es-theme",mode)}catch{}});
const checks=document.querySelector("#acceptance");checks.addEventListener("change",()=>{const n=checks.querySelectorAll("input:checked").length;checks.querySelector("progress").value=n;document.querySelector("#accept-text").textContent="Проверено "+n+" из 4 сценариев"});

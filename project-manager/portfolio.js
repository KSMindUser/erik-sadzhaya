"use strict";
const root=document.documentElement, theme=document.querySelector(".theme");
function setTheme(mode) { root.dataset.theme=mode; theme.setAttribute("aria-pressed",String(mode==="dark")); theme.querySelector("span").textContent=mode==="dark"?"☀":"◐"; }
try { setTheme(localStorage.getItem("es-theme")==="dark"?"dark":"light"); } catch { setTheme("light"); }
theme.addEventListener("click",()=>{const mode=root.dataset.theme==="dark"?"light":"dark";setTheme(mode);try{localStorage.setItem("es-theme",mode)}catch{}});
const form=document.querySelector("#evm"), fmt=new Intl.NumberFormat("ru",{minimumFractionDigits:2,maximumFractionDigits:2});
function evm(){const pv=Number(form.pv.value),ev=Number(form.ev.value),ac=Number(form.ac.value);const spi=document.querySelector("#spi"),cpi=document.querySelector("#cpi"),msg=document.querySelector("#evm-message"); if(!form.checkValidity()||!form.pv.value||!form.ev.value||!form.ac.value||pv<=0||ac<=0||ev<0){spi.textContent=cpi.textContent="—";msg.textContent="Введите корректные значения: PV и AC больше нуля, EV неотрицательный.";[...document.querySelectorAll(".bar-compare i")].forEach(x=>x.style.setProperty("--bar","0%"));return}
const s=ev/pv,c=ev/ac;spi.textContent=fmt.format(s);cpi.textContent=fmt.format(c);spi.classList.toggle("warn",s<1);cpi.classList.toggle("warn",c<1);
const pace=s<1?"Темп ниже плана":s>1?"Темп выше плана":"Темп соответствует плану";const cost=c<1?"затраты выше стоимости выполненных работ":c>1?"затраты ниже стоимости выполненных работ":"затраты соответствуют стоимости выполненных работ";msg.textContent=pace+", "+cost+".";
const max=Math.max(pv,ev,ac);[["pvbar",pv],["evbar",ev],["acbar",ac]].forEach(([id,v])=>document.getElementById(id).style.setProperty("--bar",(v/max*100)+"%"))}
form.addEventListener("input",evm);form.addEventListener("submit",e=>e.preventDefault());evm();
const checks=document.querySelector("#acceptance");checks.addEventListener("change",()=>{const n=checks.querySelectorAll("input:checked").length;checks.querySelector("progress").value=n;document.querySelector("#accept-text").textContent="Проверено "+n+" из 4 сценариев"});

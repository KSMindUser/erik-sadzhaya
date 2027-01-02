'use strict';
const theme=document.querySelector('.theme');
function repaint(){theme.setAttribute('aria-pressed',String(document.documentElement.dataset.theme==='light'))}
theme.addEventListener('click',()=>{const v=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=v;try{localStorage.setItem('es-theme',v)}catch{}repaint()});repaint();

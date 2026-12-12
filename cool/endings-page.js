import {OTS} from './engine.js';
import {story} from './content.js';
import {mountEndingMap} from './conclusions.js';
function show(role){const state=OTS.init(story,role);document.body.dataset.role=role;mountEndingMap(document.getElementById('ending-map'),state,{hasActual:false});document.querySelectorAll('[data-role-select]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.roleSelect===role)));}
document.querySelector('.role-switch').addEventListener('click',e=>{const button=e.target.closest('[data-role-select]');if(button)show(button.dataset.roleSelect)});
show('house');

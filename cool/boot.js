// Keep a useful, accessible message if an application module cannot be fetched.
import('./app.js?v=0903c').catch(error=>{
 const main=document.getElementById('main');
 main.replaceChildren();
 const panel=document.createElement('section');panel.className='paper';
 const heading=document.createElement('h1');heading.textContent='The atelier could not open';
 const text=document.createElement('p');text.textContent='Please check your connection and reload. Your saved stories are kept in this browser.';
 const retry=document.createElement('button');retry.textContent='Try again';retry.addEventListener('click',()=>location.reload());
 panel.append(heading,text,retry);main.append(panel);console.error('Could not start Who Owns Cool?',error);
});

'use strict';
const INSTA_URL='https://ig.me/m/sme_1_1';
const items=[
 {name:'Garden Cascade Marble Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:0,description:'An impressive tiered marble water feature shown within a landscaped garden setting. An elegant focal point for an outdoor courtyard or garden.'},
 {name:'Classic Tiered Stone Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:1,description:'A traditional multi-tier marble fountain design with sculpted bowls and timeless detailing.'},
 {name:'Courtyard Marble Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:2,description:'A tall sculptural fountain with a series of carved tiers, photographed among the workshop creations.'},
 {name:'Scalloped Garden Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:3,description:'A classic white stone fountain distinguished by softly scalloped bowls and a refined silhouette.'},
 {name:'Heritage Carved Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:4,description:'A statement fountain with ornate detailing, rounded basins and traditional stone carving.'},
 {name:'Tall Three-Tier Marble Fountain',group:'fountains',label:'MARBLE FOUNTAIN',image:5,description:'A tall, white marble fountain design with layered basins, suitable as an architectural focal piece.'},
 {name:'Fluted Pedestal Marble Basin',group:'basins',label:'BASINS & PLANTERS',image:6,description:'A finely shaped white marble pedestal basin with fluted contours, photographed at the workshop.'},
 {name:'Decorative Stone Garden Planters',group:'basins',label:'BASINS & PLANTERS',image:7,description:'A collection of ornamental pedestal planters in a warm golden finish. Ask about the materials and finish options.'},
 {name:'Circular Sculptural Stone Feature',group:'architecture',label:'CARVED STONEWORK',image:8,description:'A sculptural circular garden form featuring a striking ring silhouette and contrasting dark stone details.'},
 {name:'Ornamental Carved Marble Arch',group:'architecture',label:'CARVED STONEWORK',image:9,description:'Intricate floral and ornamental marble archwork showcasing the decorative side of architectural stone carving.'},
 {name:'Decorative Marble Carving',group:'architecture',label:'CARVED STONEWORK',image:10,description:'A workshop view of shaped marble details and architectural stone components with decorative edges.'},
 {name:'Sculptural Marble Water Feature',group:'fountains',label:'MARBLE FOUNTAIN',image:11,description:'A decorative sculptural fountain form with a carved basin and detailed central stone element.'}
];
const position=(n)=>({x:(n%3)*50+'%',y:(Math.floor(n/3)/3*100)+'%'});
const setPhoto=(element,index)=>{const p=position(index);element.style.setProperty('--x',p.x);element.style.setProperty('--y',p.y)};
const grid=document.getElementById('productGrid');
function renderProducts(group='all'){
 const visible=items.filter(item=>group==='all'||item.group===group);
 grid.innerHTML=visible.map(p=>{const pos=position(p.image);return '<article class="product-card"><div class="product-image" data-open="'+p.image+'" tabindex="0" role="button" aria-label="View '+p.name+'" style="--x:'+pos.x+';--y:'+pos.y+'"><span class="product-badge">'+p.label+'</span><button class="view-icon" type="button" data-open="'+p.image+'" aria-label="View details for '+p.name+'">↗</button></div><div class="product-details"><div><h3>'+p.name+'</h3><p>Details & pricing on request</p></div><button class="product-enquire" type="button" data-open="'+p.image+'" aria-label="Enquire about '+p.name+'">↗</button></div></article>'}).join('');
}
const filters=[...document.querySelectorAll('.filter')];
function selectGroup(group){filters.forEach(button=>{const active=button.dataset.filter===group;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active))});renderProducts(group)}
filters.forEach(button=>button.addEventListener('click',()=>selectGroup(button.dataset.filter)));
document.querySelectorAll('[data-category]').forEach(link=>link.addEventListener('click',()=>selectGroup(link.dataset.category)));
renderProducts();
const modal=document.getElementById('productModal');
let returnFocus=null;let selectedProduct=null;
function openProduct(index){const product=items[index];if(!product)return;selectedProduct=product;returnFocus=document.activeElement;document.getElementById('modalTitle').textContent=product.name;document.getElementById('modalDescription').textContent=product.description;document.getElementById('copyStatus').textContent='';const picture=document.getElementById('modalPicture');setPhoto(picture,product.image);picture.setAttribute('role','img');picture.setAttribute('aria-label',product.name);modal.hidden=false;document.body.classList.add('locked');document.getElementById('modalClose').focus();}
function closeProduct(){modal.hidden=true;document.body.classList.remove('locked');if(returnFocus&&returnFocus.isConnected)returnFocus.focus();}
grid.addEventListener('click',event=>{const item=event.target.closest('[data-open]');if(item)openProduct(Number(item.dataset.open))});
grid.addEventListener('keydown',event=>{if((event.key==='Enter'||event.key===' ')&&event.target.classList.contains('product-image')){event.preventDefault();openProduct(Number(event.target.dataset.open))}});
document.getElementById('modalClose').addEventListener('click',closeProduct);
modal.querySelector('[data-close]').addEventListener('click',closeProduct);
document.addEventListener('keydown',event=>{if(modal.hidden)return;if(event.key==='Escape'){closeProduct();return}if(event.key==='Tab'){const focusables=[...modal.querySelectorAll('button,a,[tabindex]:not([tabindex="-1"])')].filter(el=>!el.disabled);const first=focusables[0],last=focusables[focusables.length-1];if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}}});
function enquiryMessage(name,detail){return 'Hello SME Marble Works, my name is '+name+'. I am interested in '+detail+'. Please share available designs, specifications, prices and delivery details.'}
async function copyMessage(message,status){const el=document.getElementById(status);try{if(!navigator.clipboard?.writeText)throw new Error('Clipboard unsupported');await navigator.clipboard.writeText(message);el.textContent='Enquiry copied! Paste the message into your Instagram chat.'}catch(_){el.textContent='Clipboard unavailable. Please copy your message from the prompt.';window.prompt('Copy your enquiry message:',message)}}
document.getElementById('copyProduct').addEventListener('click',()=>{if(!selectedProduct)return;const message=enquiryMessage('a customer',selectedProduct.name);window.open(INSTA_URL,'_blank','noopener,noreferrer');void copyMessage(message,'copyStatus')});
document.getElementById('enquiryForm').addEventListener('submit',event=>{event.preventDefault();const form=event.currentTarget;if(!form.reportValidity())return;const name=document.getElementById('fullName').value.trim();const type=document.getElementById('projectType').value;const notes=document.getElementById('requirement').value.trim();const message=enquiryMessage(name,type)+' My requirement: '+notes;window.open(INSTA_URL,'_blank','noopener,noreferrer');void copyMessage(message,'formStatus')});
const menuBtn=document.getElementById('menuBtn');const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuBtn.setAttribute('aria-expanded',String(open));menuBtn.setAttribute('aria-label',open?'Close navigation':'Toggle navigation')});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuBtn.setAttribute('aria-expanded','false')}));
document.getElementById('year').textContent=new Date().getFullYear();
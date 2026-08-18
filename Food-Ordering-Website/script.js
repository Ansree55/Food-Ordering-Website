const foods=[
{id:1,name:'Masala Dosa',cat:'Tiffin',price:70,icon:'🥞',desc:'Crispy dosa filled with tasty potato masala.'},
{id:2,name:'Idli',cat:'Tiffin',price:50,icon:'🍚',desc:'Soft steamed idlis served with sambar and chutney.'},
{id:3,name:'Medu Vada',cat:'Tiffin',price:55,icon:'🍩',desc:'Crispy outside and soft inside urad dal vada.'},
{id:4,name:'Veg Meals',cat:'Meals',price:120,icon:'🍛',desc:'Rice, sambar, rasam, vegetables, curd and papad.'},
{id:5,name:'Lemon Rice',cat:'Meals',price:65,icon:'🍋',desc:'Tangy rice with peanuts and curry leaves.'},
{id:6,name:'Curd Rice',cat:'Meals',price:70,icon:'🥣',desc:'Cooling curd rice with a traditional tempering.'},
{id:7,name:'Filter Coffee',cat:'Beverages',price:25,icon:'☕',desc:'Traditional South Indian filter coffee.'},
{id:8,name:'Masala Chai',cat:'Beverages',price:20,icon:'🍵',desc:'Hot tea with ginger and cardamom.'},
{id:9,name:'Buttermilk',cat:'Beverages',price:25,icon:'🥛',desc:'Refreshing spiced buttermilk.'},
{id:10,name:'Mysore Pak',cat:'Sweets',price:40,icon:'🍰',desc:'Rich gram flour sweet made with ghee.'},
{id:11,name:'Payasam',cat:'Sweets',price:45,icon:'🍮',desc:'Traditional sweet vermicelli payasam.'},
{id:12,name:'Gulab Jamun',cat:'Sweets',price:50,icon:'🍡',desc:'Soft sweet dumplings in sugar syrup.'}
];
let cart={};let selected='All';
const money=n=>'₹'+n.toLocaleString('en-IN');
function renderCategories(){let cats=['All',...new Set(foods.map(f=>f.cat))];document.getElementById('categories').innerHTML=cats.map(c=>`<button class="category ${c===selected?'active':''}" onclick="selectCategory('${c}')">${c}</button>`).join('')}
function renderMenu(){let list=selected==='All'?foods:foods.filter(f=>f.cat===selected);document.getElementById('menu').innerHTML=list.map(f=>{let q=cart[f.id]||0;return `<article class="card"><div class="food-icon">${f.icon}</div><h3>${f.name}</h3><p>${f.desc}</p><div class="card-bottom"><span class="price">${money(f.price)}</span>${q?`<div class="stepper"><button onclick="changeQty(${f.id},-1)">−</button><b>${q}</b><button onclick="changeQty(${f.id},1)">+</button></div>`:`<button class="add" onclick="add(${f.id})">Add</button>`}</div></article>`}).join('')}
function selectCategory(c){selected=c;renderCategories();renderMenu()}
function add(id){cart[id]=(cart[id]||0)+1;toast(foods.find(f=>f.id===id).name+' added to cart');renderAll()}
function changeQty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];renderAll()}
function bill(){let entries=Object.entries(cart);let subtotal=entries.reduce((s,[id,q])=>s+foods.find(f=>f.id==id).price*q,0);let packing=entries.length?10:0;let gst=Math.round(subtotal*.05);return{subtotal,packing,gst,total:subtotal+packing+gst}}
function renderCart(){let entries=Object.entries(cart);let el=document.getElementById('cartItems');el.innerHTML=entries.length?entries.map(([id,q])=>{let f=foods.find(x=>x.id==id);return `<div class="cart-row"><div><b>${f.name}</b><small>${money(f.price)} × ${q}</small></div><div class="mini"><button onclick="changeQty(${f.id},-1)">−</button><span>${q}</span><button onclick="changeQty(${f.id},1)">+</button></div></div>`}).join(''):'<div class="empty">🛒<br><br>Your cart is empty.<br>Add some delicious food!</div>';let b=bill();subtotal.textContent=money(b.subtotal);packing.textContent=money(b.packing);gst.textContent=money(b.gst);total.textContent=money(b.total);placeOrder.disabled=!entries.length}
function renderAll(){renderCategories();renderMenu();renderCart();document.getElementById('cartCount').textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function toast(msg){let t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),1400)}
document.getElementById('cartButton').onclick=()=>{cartPanel.classList.add('open');overlay.classList.add('show')};document.getElementById('closeCart').onclick=closeCart;document.getElementById('overlay').onclick=closeCart;function closeCart(){cartPanel.classList.remove('open');overlay.classList.remove('show')}
document.getElementById('placeOrder').onclick=()=>{let b=bill();alert('Order placed successfully!\nTotal: '+money(b.total));cart={};renderAll();closeCart()};
renderAll();

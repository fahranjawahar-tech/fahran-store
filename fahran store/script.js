// Data and utilities
const products = [
  {id:1, title:'Smart Watch', price:59, img:'https://via.placeholder.com/300x200?text=Smart+Watch'},
  {id:2, title:'Wireless Earbuds', price:29, img:'https://via.placeholder.com/300x200?text=Earbuds'},
  {id:3, title:'Backpack', price:39, img:'https://via.placeholder.com/300x200?text=Backpack'},
  {id:4, title:'Sunglasses', price:19, img:'https://via.placeholder.com/300x200?text=Sunglasses'}
];

function $(id){return document.getElementById(id)}
function save(key,val){localStorage.setItem(key,JSON.stringify(val))}
function load(key,def){const v=localStorage.getItem(key);return v?JSON.parse(v):def}

// Product listing and interactions
function renderProducts(){
  const list = $('productList'); if(!list) return;
  list.innerHTML = '';
  products.forEach(p=>{
    const div = document.createElement('div'); div.className='product';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.title}" />
      <h3>${p.title}</h3>
      <p>$${p.price}</p>
      <button class="btn" data-wish="${p.id}">Add to Wishlist</button>
      <button class="btn" data-order="${p.id}" style="margin-left:8px">Order Now</button>
      <button class="btn" data-review="${p.id}" style="margin-top:8px;display:block">Write Review</button>
    `;
    list.appendChild(div);
  });
  // attach handlers
  document.querySelectorAll('[data-wish]').forEach(btn=>{
    btn.onclick = ()=>{ addToWishlist(parseInt(btn.dataset.wish)); };
  });
  document.querySelectorAll('[data-order]').forEach(btn=>{
    btn.onclick = ()=>{ addToOrders(parseInt(btn.dataset.order)); };
  });
  document.querySelectorAll('[data-review]').forEach(btn=>{
    btn.onclick = ()=>{ writeReview(parseInt(btn.dataset.review)); };
  });
}

function renderWishlist(){ const w = load('wishlist',[]); const el = $('wishlist'); if(!el) return; el.innerHTML=''; w.forEach(id=>{ const p=products.find(x=>x.id===id); if(!p) return; const d=document.createElement('div'); d.className='product'; d.innerHTML=`<h4>${p.title}</h4><p>$${p.price}</p><button class="btn" data-rem="${p.id}">Remove</button>`; el.appendChild(d); }); document.querySelectorAll('[data-rem]').forEach(b=>b.onclick=()=>{ removeFromWishlist(parseInt(b.dataset.rem)); }); }

function renderOrders(){ const o = load('orders',[]); const el = $('orders'); if(!el) return; el.innerHTML=''; o.forEach(item=>{ const p=products.find(x=>x.id===item.id); if(!p) return; const d=document.createElement('div'); d.className='product'; d.innerHTML=`<h4>${p.title}</h4><p>Qty: ${item.qty}</p><p>Total: $${p.price*item.qty}</p>`; el.appendChild(d); }); }

function renderReviews(){ const r = load('reviews',[]); const el = $('reviews'); if(!el) return; el.innerHTML=''; if(r.length===0) el.innerHTML='<p class="note">No reviews yet.</p>'; r.forEach(rv=>{ const p=products.find(x=>x.id===rv.id); const div=document.createElement('div'); div.className='reviews'; div.innerHTML=`<strong>${p?p.title:'Product'}</strong> — <small>${rv.name}</small><p>${rv.text}</p>`; el.appendChild(div); }); }

// Actions
function addToWishlist(id){
  let w = load('wishlist',[]);
  if(!w.includes(id)){ w.push(id); save('wishlist',w); alert('Added to wishlist'); renderWishlist(); } else alert('Already in wishlist');
}
function removeFromWishlist(id){
  let w = load('wishlist',[]); w = w.filter(x=>x!==id); save('wishlist',w); renderWishlist();
}
function addToOrders(id){
  let o = load('orders',[]);
  const found = o.find(x=>x.id===id);
  if(found) found.qty += 1; else o.push({id,qty:1});
  save('orders',o); alert('Order placed (simulated)'); renderOrders();
}
function writeReview(id){
  const name = prompt('Your name for review:'); if(!name) return;
  const text = prompt('Write your review:'); if(!text) return;
  const r = load('reviews',[]); r.push({id,name,text}); save('reviews',r); alert('Thank you for the review'); renderReviews();
}

// Forms: contact, report, register, login
document.addEventListener('submit', function(e){
  e.preventDefault();
  const id = e.target.id;
  if(id==='contactForm'){
    const name = $('cname').value.trim(); const email = $('cemail').value.trim(); const msg = $('cmessage').value.trim();
    if(!name||!email||!msg){ alert('Please fill all fields'); return; }
    const msgs = load('messages',[]); msgs.push({name,email,msg,at:new Date().toISOString()}); save('messages',msgs);
    alert('Message saved (simulated). Customer care will contact you.');
    e.target.reset();
  } else if(id==='reportForm'){
    const rn = $('reportName').value.trim(), re = $('reportEmail').value.trim(), rt = $('reportText').value.trim();
    if(!rn||!re||!rt){ alert('Fill the report form'); return; }
    const reps = load('reports',[]); reps.push({rn,re,rt,at:new Date().toISOString()}); save('reports',reps);
    alert('Report received (simulated).');
    e.target.reset();
  } else if(id==='registerForm'){
    const u = $('rusername').value.trim(), em=$('remail').value.trim(), pw=$('rpassword').value;
    if(pw.length<6){ alert('Password must be 6+ chars'); return; }
    const users = load('users',[]);
    if(users.find(x=>x.email===em)){ alert('Email already registered'); return; }
    users.push({username:u,email:em,password:pw}); save('users',users);
    alert('Registration successful. You can now login.');
    window.location.href='login.html';
  } else if(id==='loginForm'){
    const em = $('lemail').value.trim(), pw = $('lpassword').value;
    const users = load('users',[]);
    const u = users.find(x=>x.email===em && x.password===pw);
    if(u){ save('session',{email:em,username:u.username}); alert('Login successful'); window.location.href='index.html'; }
    else alert('Invalid credentials');
  }
});

// On load render appropriate sections
document.addEventListener('DOMContentLoaded', function(){
  renderProducts(); renderWishlist(); renderOrders(); renderReviews();
});

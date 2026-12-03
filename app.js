const products = [
 {id:1,name:"The Oxford Shirt",category:"Shirts",price:1890,old:2290,tag:"BESTSELLER",desc:"A considered everyday Oxford, cut in breathable cotton with a soft structure and clean finish.",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85",colors:[["Ivory","#e8e0d4"],["Olive","#77775c"],["Stone","#aaa397"]],sizes:["S","M","L","XL","XXL"],detail:"100% cotton · Regular fit"},
 {id:2,name:"Linen Blend Shirt",category:"Shirts",price:2190,tag:"NEW",desc:"An easy, airy layer with a relaxed silhouette. Designed to move from slow mornings to late evenings.",image:"https://images.unsplash.com/photo-1603252109303-2751441dd157?auto=format&fit=crop&w=900&q=85",colors:[["Sand","#c8b79e"],["White","#f1eee7"],["Blue","#9aa9ad"]],sizes:["S","M","L","XL"],detail:"Linen-cotton blend · Relaxed fit"},
 {id:3,name:"Tailored Everyday Trouser",category:"Trousers",price:2490,tag:"CORE",desc:"A versatile tailored trouser with a clean front, considered drape and comfortable everyday construction.",image:"https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85",colors:[["Charcoal","#454542"],["Taupe","#9b8e7e"],["Black","#252525"]],sizes:["30","32","34","36","38"],detail:"Cotton stretch · Tapered fit"},
 {id:4,name:"The Everyday Kurta",category:"Kurtas",price:1990,tag:"NEW",desc:"A modern take on a familiar classic. Minimal detailing and a comfortable silhouette for considered occasions.",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=900&q=85",colors:[["Natural","#d9cfbd"],["Sage","#a4a58e"],["Ink","#303b3d"]],sizes:["S","M","L","XL","XXL"],detail:"Cotton · Straight fit"},
 {id:5,name:"Textured Casual Shirt",category:"Shirts",price:1790,desc:"Subtle texture gives this easy shirt its character. A dependable piece with a little more depth.",image:"https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=85",colors:[["Ecru","#d6cbbb"],["Brown","#806c59"]],sizes:["S","M","L","XL"],detail:"Textured cotton · Comfort fit"},
 {id:6,name:"Pleated Formal Trouser",category:"Trousers",price:2790,tag:"LIMITED",desc:"A refined pleated trouser with a graceful drape, made to anchor both formal and relaxed looks.",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",colors:[["Stone","#b8ac9b"],["Midnight","#34383b"]],sizes:["30","32","34","36"],detail:"Premium blend · Relaxed taper"}
];
let activeProduct=null, selectedColor=0, selectedSize="", cart=[], filter="All", searchTerm="";
const $=s=>document.querySelector(s);
const money=n=>"₹"+n.toLocaleString("en-IN");
function renderProducts(){
 const filtered=products.filter(p=>(filter==="All"||p.category===filter)&&(`${p.name} ${p.category}`).toLowerCase().includes(searchTerm.toLowerCase()));
 $("#resultCount").textContent=`${filtered.length.toString().padStart(2,"0")} pieces`;
 $("#productGrid").innerHTML=filtered.map(p=>`<article class="product-card" data-id="${p.id}"><div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag||"MEHER EDIT"}</span><button class="wish" aria-label="Add ${p.name} to wishlist" data-wish="${p.id}">♡</button><button class="quick-add" data-open="${p.id}">View details +</button></div><div class="product-info"><div class="product-meta"><div><h3>${p.name}</h3><span class="details">${p.detail}</span></div><span class="price">${money(p.price)}</span></div><div class="swatch-dots">${p.colors.map(c=>`<i title="${c[0]}" style="background:${c[1]}"></i>`).join("")}</div></div></article>`).join("")||'<p class="muted">No pieces found. Try another search.</p>';
}
function openProduct(id){
 activeProduct=products.find(p=>p.id===id);selectedColor=0;selectedSize="";
 $("#modalCategory").textContent=activeProduct.category.toUpperCase()+" · MEHER EDIT";
 $("#modalName").textContent=activeProduct.name;$("#modalPrice").textContent=money(activeProduct.price);
 $("#modalDescription").textContent=activeProduct.desc;$("#modalImage").src=activeProduct.image;$("#modalImage").alt=activeProduct.name;
 $("#colourOptions").innerHTML=activeProduct.colors.map((c,i)=>`<button class="swatch ${i===0?"selected":""}" title="${c[0]}" aria-label="${c[0]}" style="background:${c[1]}" data-color="${i}"></button>`).join("");
 $("#sizeOptions").innerHTML=activeProduct.sizes.map(s=>`<button class="size-option" data-size="${s}">${s}</button>`).join("");
 $("#pinInput").value="";$("#pinMessage").textContent="Check serviceability in your area (demo).";$("#madeToggle").checked=false;$("#measureFields").classList.add("hidden");
 $("#addPrice").textContent=money(activeProduct.price);$("#productModal").classList.add("open");
}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),2400)}
function addToCart(p,size,color,custom=false){cart.push({key:Date.now()+Math.random(),id:p.id,name:p.name,price:p.price,size,color,image:p.image,custom});renderCart();closeModal();openCart();toast("Added to your demo bag");}
function renderCart(){
 $("#bagCount").textContent=cart.length;$("#drawerCount").textContent=`(${cart.length})`;
 $("#subtotal").textContent=money(cart.reduce((a,b)=>a+b.price,0));
 $("#cartItems").innerHTML=cart.length?cart.map(item=>`<div class="cart-row"><img src="${item.image}" alt=""><div><h4>${item.name}</h4><p>${item.color} · Size ${item.size}${item.custom?" · Made to measure":""}</p><b>${money(item.price)}</b><p><button data-remove="${item.key}">Remove</button></p></div></div>`).join(""):'<div class="empty-cart">Your bag is waiting for something considered.</div>';
}
function openCart(){$("#cartDrawer").classList.add("open");$("#drawerBackdrop").classList.add("open")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#drawerBackdrop").classList.remove("open")}
function closeModal(){$("#productModal").classList.remove("open")}
$("#productGrid").addEventListener("click",e=>{
 const wish=e.target.closest("[data-wish]");if(wish){e.stopPropagation();wish.textContent=wish.textContent==="♡"?"♥":"♡";toast(wish.textContent==="♥"?"Saved to demo wishlist":"Removed from wishlist");return}
 const open=e.target.closest("[data-open]");if(open)openProduct(Number(open.dataset.open));
});
$("#filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
$("#colourOptions").addEventListener("click",e=>{const b=e.target.closest("[data-color]");if(!b)return;selectedColor=Number(b.dataset.color);document.querySelectorAll(".swatch").forEach(x=>x.classList.toggle("selected",x===b))});
$("#sizeOptions").addEventListener("click",e=>{const b=e.target.closest("[data-size]");if(!b)return;selectedSize=b.dataset.size;document.querySelectorAll(".size-option").forEach(x=>x.classList.toggle("selected",x===b))});
$("#madeToggle").addEventListener("change",e=>$("#measureFields").classList.toggle("hidden",!e.target.checked));
$("#addToBag").addEventListener("click",()=>{if(!selectedSize){toast("Please select a size first");return}addToCart(activeProduct,selectedSize,activeProduct.colors[selectedColor][0],$("#madeToggle").checked)});
$("#modalClose").addEventListener("click",closeModal);$("#productModal").addEventListener("click",e=>{if(e.target===$("#productModal"))closeModal()});
$("#bagToggle").addEventListener("click",openCart);$("#cartClose").addEventListener("click",closeCart);$("#drawerBackdrop").addEventListener("click",closeCart);
$("#cartItems").addEventListener("click",e=>{const b=e.target.closest("[data-remove]");if(!b)return;cart=cart.filter(x=>String(x.key)!==b.dataset.remove);renderCart()});
$("#checkoutBtn").addEventListener("click",()=>toast("Demo checkout only — connect payment services in a later phase."));
$("#pinCheckBtn").addEventListener("click",()=>{const pin=$("#pinInput").value.trim();$("#pinMessage").textContent=/^[1-9][0-9]{5}$/.test(pin)?"Demo: delivery serviceability check passed for this PIN.":"Please enter a valid 6-digit PIN code.";});
$("#searchToggle").addEventListener("click",()=>{$("#searchPanel").classList.toggle("open");$("#searchInput").focus()});$("#searchClose").addEventListener("click",()=>{$("#searchPanel").classList.remove("open");searchTerm="";$("#searchInput").value="";renderProducts()});
$("#searchInput").addEventListener("input",e=>{searchTerm=e.target.value;renderProducts()});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$("#mainNav").addEventListener("click",()=>$("#mainNav").classList.remove("open"));
document.querySelectorAll(".category-card").forEach(c=>c.addEventListener("click",()=>{filter=c.dataset.category;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x.dataset.filter===filter));renderProducts()}));
$("#accountBtn").addEventListener("click",()=>toast("Customer account and OTP login will be enabled with the backend."));
$("#newsletterForm").addEventListener("submit",e=>{e.preventDefault();toast("Thank you — demo subscription received.");e.target.reset()});
renderProducts();renderCart();

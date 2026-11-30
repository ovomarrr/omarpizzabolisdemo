/* ============================================================
   Pizza Boli's Woodbridge — interactions
   Tab routing · live open/closed status · menu + cart · deals
   · testimonial rotation · scroll reveal
   ============================================================ */
"use strict";

const $  = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const fmt = n => "$" + n.toFixed(2);

/* ---------------- menu data ---------------- */
/* Prices are typical menu prices; the $ specials on the Deals tab
   are the store's printed specials. */
const MENU = [
  /* ---- pizza (sizes: Sm 10" / Md 12" / Lg 14" / XL 16-18") ---- */
  {id:"cheese",  cat:"pizza", name:"Cheese Pizza", tag:"NY Style", desc:"Our special blend of 100% fresh cheese on hand-tossed NY-style dough.", sizes:{Sm:9.99,Md:13.49,Lg:16.99,XL:19.99}},
  {id:"white",   cat:"pizza", name:"White Pizza", tag:"Customer Favorite", desc:"Fresh dough basted with olive oil, garlic, oregano, asiago, mozzarella & provolone.", sizes:{Sm:11.49,Md:15.49,Lg:18.99,XL:21.99}},
  {id:"buster",  cat:"pizza", name:"The Meal Buster", tag:"Best Seller", desc:"Pepperoni, sausage, mushrooms, onions, green peppers & black olives.", sizes:{Sm:13.99,Md:17.99,Lg:21.49,XL:24.99}},
  {id:"meatster",cat:"pizza", name:"The Meatster", tag:"For Carnivores", desc:"Pepperoni, sausage, ham, seasoned beef & bacon. Every meat we've got.", sizes:{Sm:13.99,Md:17.99,Lg:21.49,XL:24.99}},
  {id:"supreme", cat:"pizza", name:"Boli's Supreme", tag:"Loaded", desc:"The works — pepperoni, sausage, veggies and our fresh cheese blend.", sizes:{Sm:14.49,Md:18.49,Lg:22.49,XL:25.99}},
  {id:"bbq",     cat:"pizza", name:"BBQ Chicken Pizza", desc:"Sweet & smoky BBQ sauce, grilled chicken, onions and melted cheese.", sizes:{Sm:13.49,Md:17.49,Lg:20.99,XL:23.99}},
  {id:"buffchx", cat:"pizza", name:"Buffalo Chicken Pizza", desc:"Buffalo-spiced chicken with mozzarella and a drizzle of ranch.", sizes:{Sm:13.49,Md:17.49,Lg:20.99,XL:23.99}},
  {id:"alfchx",  cat:"pizza", name:"Chicken Alfredo Pizza", desc:"Creamy alfredo base, grilled chicken, garlic and mozzarella.", sizes:{Sm:13.49,Md:17.49,Lg:20.99,XL:23.99}},
  {id:"hawaiian",cat:"pizza", name:"Hawaiian Pizza", desc:"Ham and pineapple. The debate ends here — it's delicious.", sizes:{Sm:12.49,Md:16.49,Lg:19.99,XL:22.99}},
  {id:"crab",    cat:"pizza", name:"Maryland Style Crab Pizza", tag:"DMV Special", desc:"Jumbo lump crab with our seasoning blend and cheese. A DMV classic.", sizes:{Sm:15.49,Md:19.99,Lg:23.99,XL:26.99}},
  {id:"veggie",  cat:"pizza", name:"The Vegilicious", tag:"Vegetarian", desc:"Mushrooms, onions, peppers, olives, tomatoes, spinach and broccoli.", sizes:{Sm:13.49,Md:17.49,Lg:20.99,XL:23.99}},

  /* ---- wings ---- */
  {id:"w6",  cat:"wings", name:"Jumbo Wings — 6 pc", desc:"Fresh jumbo wings tossed in your choice of sauce. Ranch or blue cheese on the side.", price:9.99},
  {id:"w9",  cat:"wings", name:"Jumbo Wings — 9 pc", desc:"Fresh jumbo wings tossed in your choice of sauce.", price:13.99},
  {id:"w12", cat:"wings", name:"Jumbo Wings — 12 pc", tag:"Party Ready", desc:"A dozen jumbo wings in your sauce. Built for the game.", price:17.49},
  {id:"bw6", cat:"wings", name:"Boneless Wings — 6 pc", desc:"Crispy boneless wings tossed in your sauce.", price:8.99},
  {id:"bw12",cat:"wings", name:"Boneless Wings — 12 pc", desc:"Crispy boneless wings tossed in your sauce.", price:15.49},

  /* ---- subs (12" whole; 8" half available) ---- */
  {id:"steak",   cat:"subs", name:"Philly Cheesesteak Sub", tag:"12\" Whole", desc:"Shaved steak, grilled onions and melted cheese on a fresh roll. 8\" half available.", price:12.99},
  {id:"csteak",  cat:"subs", name:"Cheesesteak Sub", tag:"12\" Whole", desc:"The original — steak, cheese and the works.", price:12.49},
  {id:"chsteak", cat:"subs", name:"Chicken Cheesesteak Sub", tag:"12\" Whole", desc:"Grilled chicken, onions and cheese, Philly-style.", price:12.49},
  {id:"meatball",cat:"subs", name:"Italian Meatball Sub", tag:"12\" Whole", desc:"House meatballs, marinara and melted mozzarella.", price:11.49},
  {id:"chparm",  cat:"subs", name:"Chicken Parmesan Sub", desc:"Crispy chicken cutlet, marinara and mozzarella.", price:12.49},
  {id:"coldcut", cat:"subs", name:"Italian Cold Cut Sub", desc:"Ham, salami, provolone, oil, vinegar, oregano and the fixings.", price:11.99},
  {id:"grchx",   cat:"subs", name:"Grilled Chicken Sub", desc:"Marinated grilled chicken with lettuce, tomato and mayo.", price:12.49},

  /* ---- stromboli ---- */
  {id:"storig", cat:"stromboli", name:"Original Stromboli", tag:"Folded Fresh", desc:"Sauce, ground beef and cheese folded in fresh dough. Served with pizza sauce.", price:13.99},
  {id:"stbyo",  cat:"stromboli", name:"Build-Your-Own Stromboli", desc:"Pick up to 3 toppings, folded by hand and baked golden.", price:12.99},
  {id:"stpep",  cat:"stromboli", name:"Pepperoni & Cheese Roll", desc:"Pepperoni and cheese rolled in fresh dough, with pizza sauce on the side.", price:12.49},

  /* ---- pasta ---- */
  {id:"palf",  cat:"pasta", name:"Chicken Fettuccine Alfredo", tag:"With Garlic Bread", desc:"Fettuccine in creamy alfredo with grilled chicken.", price:14.99},
  {id:"plas",  cat:"pasta", name:"Baked Lasagna", tag:"With Garlic Bread", desc:"Layers of pasta, meat sauce and cheese, baked bubbling.", price:14.49},
  {id:"pspag", cat:"pasta", name:"Spaghetti with Meatballs", tag:"With Garlic Bread", desc:"Classic spaghetti, house marinara and meatballs.", price:12.99},
  {id:"pparm", cat:"pasta", name:"Chicken Parmesan Pasta", tag:"With Garlic Bread", desc:"Crispy chicken over pasta with marinara and mozzarella.", price:14.99},

  /* ---- salads ---- */
  {id:"sgarden",cat:"salads", name:"Garden Salad", desc:"Crisp greens, tomatoes, cucumbers, onions and your choice of dressing.", price:8.49},
  {id:"scaesar",cat:"salads", name:"Caesar Salad", desc:"Romaine, parmesan, croutons and creamy caesar dressing.", price:8.99},
  {id:"sgreek", cat:"salads", name:"Greek Salad", desc:"Feta, olives, peppers, onions over crisp greens.", price:9.49},
  {id:"scobb",  cat:"salads", name:"Boli's Cobb Salad", tag:"Hearty", desc:"Grilled chicken, bacon, egg, avocado and bleu cheese over greens.", price:10.99},

  /* ---- sides ---- */
  {id:"mosticks",cat:"sides", name:"Mozzarella Sticks", desc:"Golden-fried sticks of mozzarella with marinara for dipping.", price:7.99},
  {id:"garlic",  cat:"sides", name:"Garlic Bread with Cheese", desc:"Fresh bread, garlic butter and melted cheese.", price:6.49},
  {id:"fries",   cat:"sides", name:"Crispy Fries", desc:"Golden and salty. Add cheese or go western style.", price:4.99},
  {id:"onion",   cat:"sides", name:"Onion Rings", desc:"Thick-cut, crunchy and golden.", price:6.49},
  {id:"poppers", cat:"sides", name:"Jalapeño Poppers", desc:"Cream-cheese filled with just the right kick.", price:7.49},
  {id:"bitebox", cat:"sides", name:"Boli's Bite Box", tag:"Shareable", desc:"A little bit of everything fried and delicious.", price:9.99},

  /* ---- desserts & drinks ---- */
  {id:"cinna", cat:"sweets", name:"CinnaBOLI Sticks", tag:"Signature", desc:"Fresh dough sticks rolled in cinnamon sugar with sweet icing.", price:7.49},
  {id:"cheese",cat:"sweets", name:"Cheesecake", desc:"Rich, dense New-York-style slice.", price:5.99},
  {id:"oreo",  cat:"sweets", name:"Oreo Cheesecake", desc:"Cheesecake loaded with cookies and cream.", price:6.49},
  {id:"cookie",cat:"sweets", name:"Cookie Pie", desc:"A giant warm cookie baked pie-style. Add a scoop.", price:6.99},
  {id:"pepsi", cat:"sweets", name:"20 oz Pepsi Products", desc:"Pepsi, Dr Pepper, Mountain Dew and more.", price:2.49},
  {id:"twoL",  cat:"sweets", name:"2-Liter Bottle", desc:"Pepsi family products to share.", price:3.99},
];

const CATS = [
  {id:"all",      label:"Everything"},
  {id:"pizza",    label:"Pizza"},
  {id:"wings",    label:"Wings"},
  {id:"subs",     label:"Subs & Sandwiches"},
  {id:"stromboli",label:"Stromboli"},
  {id:"pasta",    label:"Pasta"},
  {id:"salads",   label:"Salads"},
  {id:"sides",    label:"Sides & Apps"},
  {id:"sweets",   label:"Desserts & Drinks"},
];

const CAT_COLORS = {
  pizza:    "linear-gradient(135deg,#E8630A,#f08a3c)",
  wings:    "linear-gradient(135deg,#B3541E,#d97a3a)",
  subs:     "linear-gradient(135deg,#3A2219,#6a4330)",
  stromboli:"linear-gradient(135deg,#C94F04,#E8630A)",
  pasta:    "linear-gradient(135deg,#1E7B32,#2fa04a)",
  salads:   "linear-gradient(135deg,#2E6B34,#4a9a52)",
  sides:    "linear-gradient(135deg,#8a5a2b,#b57a3a)",
  sweets:   "linear-gradient(135deg,#7c3f8f,#a561b8)",
};

const CAT_ICONS = {
  pizza:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21 2.8 4.8A11.9 11.9 0 0 1 12 1c3.5 0 6.7 1.5 9.2 3.8L12 21z"/></svg>`,
  wings:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.2 2.8a5.2 5.2 0 0 0-7.4 7.4l-4.3 4.3a2.3 2.3 0 1 0 3.2 3.2l.5-.5.5.5a2.3 2.3 0 1 0 3.2-3.2l4.3-4.3a5.2 5.2 0 0 0 0-7.4z"/></svg>`,
  subs:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="1.5" y="8.5" width="21" height="7" rx="3.5"/><path d="M6 8.5v7M12 8.5v7M18 8.5v7" stroke="#fff" stroke-width="1" opacity=".55"/></svg>`,
  stromboli:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 18a9 9 0 0 1 18 0v3H3v-3z"/><path d="M8 18c0-4 2-7 4-7s4 3 4 7" stroke="#fff" stroke-width="1" fill="none" opacity=".55"/></svg>`,
  pasta:`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M6 12c2-1.5 4-1.5 6 0s4 1.5 6 0M7 15.5c1.7-1 3.3-1 5 0s3.3 1 5 0" stroke-linecap="round"/></svg>`,
  salads:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5C10.5 3.5 4 10 4 20.5c10.5 0 16.5-6.5 16.5-17z"/><path d="M4 20.5 14 10.5" stroke="#fff" stroke-width="1.4" opacity=".6"/></svg>`,
  sides:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.5 9.5h13L17 21.5H7L5.5 9.5z"/><path d="M8.5 9V3.5M12 9V2.5M15.5 9V3.5" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`,
  sweets:`<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.5 12a6.5 6.5 0 0 1 13 0v1.5h-13V12z"/><path d="M5.5 13.5h13L17 21H7l-1.5-7.5z"/><path d="M12 5.5 14 2" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg>`,
};

/* ---------------- deals data (store's printed specials) ---------------- */
const DEALS = [
  {title:"Two Large 1-Topping Pizzas", price:"$20", badge:"House Famous", desc:"Two large pizzas, any one topping each. The deal everyone knows.", fine:"+ tax"},
  {title:"Boli's Bundle", price:"$20", badge:"Best Value", desc:"Large 1-topping pizza + cheesy bread sticks + CinnaBOLI Sticks. Dinner handled.", fine:"+ tax"},
  {title:"Game Day Pack", price:"$28.99", badge:"Game Day", desc:"Large 2-topping pizza + 9 wings + a 2-liter Pepsi product.", fine:"+ tax"},
  {title:"Sub Combo", price:"$13.99", badge:"Lunch", desc:"Any 8\" sub or wrap + crispy fries + a 20 oz drink.", fine:"+ tax"},
  {title:"UnBolivable Stuffed Crust", price:"$11.99", badge:"New", desc:"Medium stuffed-crust pizza with one topping. Yes, eleven ninety-nine.", fine:"+ tax"},
  {title:"Mix Match Munch", price:"$12.99", badge:"Steal", desc:"Large 2-topping pizza, one price. No fine print, just pizza.", fine:"+ tax"},
  {title:"Double Deal", price:"$26.99", badge:"Feed The Block", desc:"Two large 2-topping pizzas. Party math solved.", fine:"+ tax"},
  {title:"Wings N' Things", price:"$17.99", badge:"Wing Night", desc:"A wing pack built for sharing — jumbo wings plus sides.", fine:"+ tax"},
];

/* ---------------- testimonials (demo copy) ---------------- */
const TESTIMONIALS = [
  {q:"“Best wings in Woodbridge, and the Meal Buster is exactly that — a meal.”", n:"Marcus T."},
  {q:"“Open past midnight on a Friday? This place saved our movie night.”", n:"Danielle R."},
  {q:"“The Maryland crab pizza is a DMV thing and they nail it. Order it.”", n:"Kevin O."},
  {q:"“Delivery showed up in about half an hour, hot and loaded. New spot.”", n:"Priya S."},
];

/* ---------------- state ---------------- */
const state = { cart:{}, sizes:{}, cat:"all", orderType:"pickup" };
try { state.cart = JSON.parse(localStorage.getItem("bolis-cart") || "{}"); } catch(e){ state.cart = {}; }
const saveCart = () => { try { localStorage.setItem("bolis-cart", JSON.stringify(state.cart)); } catch(e){} };

/* ================= tab routing ================= */
function go(page, push=true){
  $$(".page").forEach(p => p.classList.toggle("active", p.id === "page-"+page));
  $$(".tab").forEach(t => t.classList.toggle("active", t.dataset.go === page));
  $("#tabs").classList.remove("open");
  $("#burger").classList.remove("open");
  window.scrollTo({top:0, behavior:"instant"});
  if(push) history.replaceState(null,"","#"+page);
  requestAnimationFrame(observeReveals);
}
document.addEventListener("click", e => {
  const link = e.target.closest("[data-go]");
  if(!link) return;
  e.preventDefault();
  go(link.dataset.go);
});

$("#burger").addEventListener("click", () => {
  $("#tabs").classList.toggle("open");
  $("#burger").classList.toggle("open");
});

/* ================= open/closed status ================= */
/* Mon–Thu & Sun 10:30–24:00 · Fri–Sat 10:30–1:00 */
function storeStatus(){
  const now = new Date();
  const day = now.getDay();                 // 0 Sun … 6 Sat
  const mins = now.getHours()*60 + now.getMinutes();
  const OPEN = 630;                          // 10:30 AM
  const closeToday = (day===5 || day===6) ? 1500 : 1440;   // 1 AM or midnight

  let isOpen = mins >= OPEN && mins < closeToday;
  if(!isOpen){                               // still in yesterday's late run?
    const y = (day+6)%7;
    const yClose = (y===5 || y===6) ? 1500 : 1440;
    if(yClose > 1440 && mins < yClose-1440) isOpen = true;
  }
  const pill = $("#statusPill"), txt = $("#statusText");
  if(isOpen){
    pill.classList.add("open"); pill.classList.remove("closed");
    txt.textContent = (day===5||day===6) ? "Open now · until 1:00 AM" : "Open now · until 12:00 AM";
  } else {
    pill.classList.add("closed"); pill.classList.remove("open");
    txt.textContent = "Closed · opens 10:30 AM";
  }
  const note = $("#hoursNote");
  if(note) note.textContent = isOpen
    ? "We're open right now — call or order online and we'll start your food."
    : "We're closed right now — online orders pick up again at 10:30 AM.";
}
storeStatus(); setInterval(storeStatus, 60000);

/* ================= menu render ================= */
function itemPrice(it){
  if(it.sizes) return it.sizes[state.sizes[it.id] || "Lg"];
  return it.price;
}
function sizeLabel(it){
  return it.sizes ? (state.sizes[it.id] || "Lg") : "";
}
function renderChips(){
  $("#chips").innerHTML = CATS.map(c =>
    `<button class="chip ${c.id===state.cat?"on":""}" data-cat="${c.id}">${c.label}</button>`).join("");
}
function renderMenu(){
  const grid = $("#menuGrid");
  const items = MENU.filter(it => state.cat==="all" || it.cat===state.cat);
  grid.innerHTML = items.map(it => {
    const sz = it.sizes
      ? `<div class="m-sizes">${Object.keys(it.sizes).map(s =>
          `<button class="size-chip ${s===(state.sizes[it.id]||"Lg")?"on":""}" data-size="${s}" data-id="${it.id}">${s}</button>`).join("")}</div>`
      : "";
    return `
    <article class="m-card" data-item="${it.id}">
      <div class="m-top">
        <div class="m-ic" style="background:${CAT_COLORS[it.cat]}">${CAT_ICONS[it.cat]}</div>
        <div>
          ${it.tag ? `<span class="m-tag">${it.tag}</span><br>` : ""}
          <h3>${it.name}</h3>
        </div>
      </div>
      <p class="m-desc">${it.desc}</p>
      ${sz}
      <div class="m-bottom">
        <span class="m-price" id="price-${it.id}">${fmt(itemPrice(it))}</span>
        <button class="m-add" data-add="${it.id}">Add +</button>
      </div>
    </article>`;
  }).join("");
}
$("#chips").addEventListener("click", e => {
  const c = e.target.closest("[data-cat]");
  if(!c) return;
  state.cat = c.dataset.cat;
  renderChips(); renderMenu();
});
$("#menuGrid").addEventListener("click", e => {
  const s = e.target.closest("[data-size]");
  if(s){ state.sizes[s.dataset.id] = s.dataset.size;
    const card = s.closest(".m-card");
    card.querySelectorAll(".size-chip").forEach(b => b.classList.toggle("on", b===s));
    const it = MENU.find(m => m.id===s.dataset.id);
    $("#price-"+it.id).textContent = fmt(itemPrice(it));
    return;
  }
  const a = e.target.closest("[data-add]");
  if(a) addToCart(a.dataset.add);
});

/* ================= cart ================= */
function cartCount(){ return Object.values(state.cart).reduce((n,q)=>n+q,0); }
function cartTotal(){
  return Object.entries(state.cart).reduce((sum,[key,q]) => {
    const [id,size] = key.split("::");
    const it = MENU.find(m => m.id===id);
    return sum + (it ? (it.sizes ? it.sizes[size] : it.price) * q : 0);
  },0);
}
function addToCart(id, silent){
  const it = MENU.find(m => m.id===id);
  if(!it) return;
  const size = it.sizes ? (state.sizes[id] || "Lg") : "";
  const key = id + "::" + size;
  state.cart[key] = (state.cart[key] || 0) + 1;
  saveCart(); renderCart();
  toast(`Added ${it.name}${size ? " ("+size+")" : ""} — ${fmt(it.sizes ? it.sizes[size] : it.price)}`);
  bumpCart();
}
function bumpCart(){
  const el = $("#cartCount");
  el.textContent = cartCount();
  el.classList.toggle("show", cartCount()>0);
  el.style.transform = "scale(1.5)";
  setTimeout(()=>{ el.style.transform=""; }, 180);
}
function renderCart(){
  const box = $("#cartItems");
  const keys = Object.keys(state.cart);
  if(!keys.length){
    box.innerHTML = `<p class="cart-empty">Your cart is empty.<br>Head to the menu and pile it up.</p>`;
  } else {
    box.innerHTML = keys.map(key => {
      const [id,size] = key.split("::");
      const it = MENU.find(m => m.id===id);
      const q = state.cart[key];
      const unit = it.sizes ? it.sizes[size] : it.price;
      return `
      <div class="c-item">
        <div class="c-info"><h4>${it.name}</h4><span>${size ? size+" · " : ""}${fmt(unit)} each</span></div>
        <div class="qty">
          <button data-dec="${key}" aria-label="Less">−</button><b>${q}</b>
          <button data-inc="${key}" aria-label="More">+</button>
        </div>
        <span class="c-price">${fmt(unit*q)}</span>
      </div>`;
    }).join("");
  }
  $("#cartTotal").textContent = fmt(cartTotal());
  bumpCart();
}
$("#cartItems").addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
  if(inc){ state.cart[inc.dataset.inc]++; }
  else if(dec){
    const k = dec.dataset.dec;
    if(--state.cart[k] <= 0) delete state.cart[k];
  } else return;
  saveCart(); renderCart();
});

const openCart  = () => { $("#cart").classList.add("show"); $("#overlay").classList.add("show"); };
const closeCart = () => { $("#cart").classList.remove("show"); $("#overlay").classList.remove("show"); };
$("#cartBtn").addEventListener("click", openCart);
$("#cartClose").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", e => { if(e.key==="Escape") closeCart(); });

/* ================= order buttons ================= */
const ORDER_URL = "https://woodbridge-lorton.pizzabolis.com/";
function orderFlow(){
  if(cartCount() > 0){ openCart(); return; }
  toast(state.orderType==="pickup" ? "Pickup it is — opening our order site…" : "Delivery it is — opening our order site…");
  setTimeout(()=> window.open(ORDER_URL, "_blank", "noopener"), 700);
}
["#orderBtn","#heroOrder","#ctaOrder"].forEach(sel => { const b=$(sel); if(b) b.addEventListener("click", orderFlow); });
$$(".ot-btn").forEach(b => b.addEventListener("click", () => {
  $$(".ot-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  state.orderType = b.dataset.ot;
}));

/* ================= deals render ================= */
$("#dealsGrid").innerHTML = DEALS.map(d => `
  <article class="d-card">
    <span class="d-badge">${d.badge}</span>
    <h3>${d.title}</h3>
    <p>${d.desc}</p>
    <span class="d-price">${d.price}</span>
    <span class="d-fine">${d.fine} · order by phone or online</span>
  </article>`).join("");

/* ================= testimonials ================= */
let tIdx = 0, tTimer;
$("#tDots").innerHTML = TESTIMONIALS.map((_,i) => `<button data-t="${i}" class="${i===0?"on":""}" aria-label="Review ${i+1}"></button>`).join("");
function showT(i){
  tIdx = i;
  const card = $("#tCard");
  card.classList.add("fade");
  setTimeout(()=>{
    $("#tQuote").textContent = TESTIMONIALS[i].q;
    $("#tName").textContent  = "— " + TESTIMONIALS[i].n;
    card.classList.remove("fade");
  }, 300);
  $$("#tDots button").forEach((b,j)=>b.classList.toggle("on", j===i));
}
$("#tDots").addEventListener("click", e => {
  const b = e.target.closest("[data-t]");
  if(b){ showT(+b.dataset.t); restartT(); }
});
function restartT(){ clearInterval(tTimer); tTimer = setInterval(()=>showT((tIdx+1)%TESTIMONIALS.length), 5200); }
tTimer = setInterval(()=>showT((tIdx+1)%TESTIMONIALS.length), 5200);

/* ================= scroll reveal ================= */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add("in"); io.unobserve(en.target); } });
},{threshold:.12});
function observeReveals(){
  $$(".page.active .reveal:not(.in)").forEach(el => io.observe(el));
}

/* ================= toast ================= */
let toastTimer;
function toast(msg){
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>t.classList.remove("show"), 2400);
}

/* ================= misc ================= */
window.addEventListener("scroll", ()=> $("#header").classList.toggle("scrolled", scrollY>10), {passive:true});
$("#year").textContent = new Date().getFullYear();

/* init */
renderChips();
renderMenu();
renderCart();
const start = (location.hash || "#home").slice(1);
go(CATS.some(c=>c.id===start) || ["home","menu","deals","about","contact"].includes(start) ? start : "home", false);

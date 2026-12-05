(function(){
"use strict";
var $ = function(i){ return document.getElementById(i); };
var rm = matchMedia("(prefers-reduced-motion:reduce)").matches;
var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
var A = !!(window.gsap && window.ScrollTrigger) && !rm;
if (A) { gsap.registerPlugin(ScrollTrigger); document.documentElement.classList.add("anim"); }

/* ===== Fallback SVG generator ===== */
function shoeSVG(c) {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 320">' +
    '<ellipse cx="250" cy="278" rx="190" ry="10" fill="#000" opacity=".08"/>' +
    '<path d="M60 240 Q60 220 85 218 L420 218 Q455 218 455 240 Q455 265 420 265 L85 265 Q60 265 60 240Z" fill="' + c.sole + '"/>' +
    '<ellipse cx="405" cy="242" rx="24" ry="20" fill="' + c.heel + '"/>' +
    '<path d="M60 220 Q70 175 115 150 Q170 115 235 118 Q295 120 350 145 L420 180 Q430 190 430 218 Z" fill="' + c.upper + '"/>' +
    '<path d="M130 185 Q230 158 350 182 Q270 198 170 193 Z" fill="' + c.swoosh + '"/>' +
    '<g stroke="' + c.lace + '" stroke-width="3.5" stroke-linecap="round" opacity=".95">' +
    '<line x1="175" y1="150" x2="205" y2="168"/><line x1="200" y1="142" x2="230" y2="160"/>' +
    '<line x1="225" y1="138" x2="255" y2="156"/><line x1="250" y1="138" x2="280" y2="156"/></g>' +
    '</svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}
var FALLBACK_COLORS = {
  orange: { upper: "#f25c05", swoosh: "#111111", sole: "#ffffff", heel: "#d44a00", lace: "#111111" },
  black: { upper: "#1a1a1a", swoosh: "#ffffff", sole: "#ffffff", heel: "#333333", lace: "#ffffff" },
  grey:  { upper: "#a8a9a5", swoosh: "#111111", sole: "#ffffff", heel: "#8c8c8c", lace: "#ffffff" },
  red:   { upper: "#e63946", swoosh: "#111111", sole: "#ffffff", heel: "#c1121f", lace: "#ffffff" },
  white: { upper: "#f0f0f0", swoosh: "#111111", sole: "#ffffff", heel: "#dddddd", lace: "#111111" },
  navy:  { upper: "#2b3a67", swoosh: "#ffffff", sole: "#ffffff", heel: "#1a2740", lace: "#ffffff" }
};

/* ===== PRODUCT PHOTOS (embedded, one per colourway) ===== */
var IMG = {"nikeRed": "images/nike-air-max-270-red.webp", "nikeWhite": "images/nike-air-max-270-white.webp", "nikeBlack": "images/nike-air-max-270-black.webp", "ubBlack": "images/adidas-ultraboost-22-black.webp", "ubGrey": "images/adidas-ultraboost-22-grey.webp", "ubYellow": "images/adidas-ultraboost-22-yellow.webp", "kayBlack": "images/asics-kayano-30-black-yellow.webp", "kayGrey": "images/asics-kayano-30-grey.webp", "kayTeal": "images/asics-kayano-30-teal.webp", "hokaGrey": "images/hoka-clifton-9-grey.webp", "hokaBeige": "images/hoka-clifton-9-oat.webp", "hokaBlack": "images/hoka-clifton-9-black.webp", "nbBlue": "images/new-balance-1080v13-blue.webp", "nbBlack": "images/new-balance-1080v13-black.webp", "nbWhite": "images/new-balance-1080v13-white.webp", "brCamo": "images/brooks-ghost-15-camo.webp", "brBlue": "images/brooks-ghost-15-blue.webp", "brPurple": "images/brooks-ghost-15-purple.webp"};

/* ===== PRODUCTS (real images, real specs) ===== */
var PRODUCTS = [
  {
    id:0, brand:"Nike", name:"Air Max 270", category:"Lifestyle · Everyday",
    price:170, compare:null, tag:"Best seller",
    variants:[{name:"Black/White",hex:"#1a1a1a",fb:"black",images:[IMG.nikeBlack]},{name:"White/Black",hex:"#f0f0f0",fb:"white",images:[IMG.nikeWhite]},{name:"University Red/Black",hex:"#c8102e",fb:"red",images:[IMG.nikeRed]}],
    stock:{38:0,39:0,40:2,41:3,42:3,43:2,44:2,45:1,46:0,47:0,48:0,49:0},
    desc:"Nike's first lifestyle Air Max brings you style, comfort and big attitude. The Max Air 270 unit delivers unrivaled, all-day comfort, while woven and synthetic fabric on the upper provides a lightweight, airy feel.",
    features:["Max Air 270 unit for all-day cushioning","Woven and synthetic fabric upper","Foam midsole for soft comfort","Rubber outsole for traction","Stretchy inner sleeve for a personalised fit"],
    specs:[["Style","AH8050-602 (red/black)"],["Upper","Woven + synthetic"],["Midsole","Foam + Max Air 270"],["Outsole","Rubber"],["Fit","Fits small; order half a size up"]]
  },
  {
    id:1, brand:"Adidas", name:"Ultraboost 22", category:"Running · Everyday",
    price:190, compare:null, tag:"Responsive",
    variants:[{name:"Core Black",hex:"#1a1a1a",fb:"black",images:[IMG.ubBlack]},{name:"Grey",hex:"#8a8d91",fb:"grey",images:[IMG.ubGrey]},{name:"Solar Yellow",hex:"#d7f000",fb:"orange",images:[IMG.ubYellow]}],
    stock:{38:1,39:1,40:2,41:2,42:2,43:2,44:2,45:1,46:1,47:0,48:0,49:0},
    desc:"Responsive running shoes with a foot-hugging upper. These running shoes are built with responsive BOOST cushioning to energise your stride. They have a narrower heel fit and lower instep curve for a snug feel.",
    features:["adidas PRIMEKNIT textile upper","BOOST midsole for energy return","Linear Energy Push system","Stretchweb outsole with Continental™ Better Rubber","Narrower heel fit and lower instep curve"],
    specs:[["Weight","276 g (size UK 5.5)"],["Drop","9 mm (heel 24 mm / forefoot 15 mm)"],["Upper","adidas PRIMEKNIT"],["Midsole","BOOST"],["Outsole","Continental™ Better Rubber"],["Product code","GX3062 (Core Black)"]]
  },
  {
    id:2, brand:"ASICS", name:"GEL-KAYANO 30", category:"Running · Stability",
    price:160, compare:200, tag:"30 years",
    variants:[{name:"Black/Glow Yellow",hex:"#1a1a1a",fb:"black",images:[IMG.kayBlack]},{name:"Grey/White",hex:"#6b6f73",fb:"grey",images:[IMG.kayGrey]},{name:"Teal/Orange",hex:"#5f9ea0",fb:"navy",images:[IMG.kayTeal]}],
    stock:{38:1,39:1,40:2,41:3,42:3,43:2,44:2,45:1,46:1,47:0,48:0,49:0},
    desc:"The GEL-KAYANO 30 celebrates 30 years of innovative stability and cushioning. It focuses on delivering holistic, adaptive stability with premium comfort underfoot. Ideal for runners looking for moderate support and high cushioning.",
    features:["4D GUIDANCE SYSTEM™ for adaptive stability","FF BLAST™ PLUS ECO foam for softer landings","PureGEL™ technology for shock absorption","Engineered stretch knit upper","OrthoLite™ X-55 sockliner","Reflective details for visibility"],
    specs:[["Weight","303 g / 10.6 oz"],["Drop","10 mm"],["Stack height","40 mm – 30 mm"],["Support","Stability"],["Cushion","Maximum"],["Style","1011B548.402"]]
  },
  {
    id:3, brand:"HOKA", name:"Clifton 9", category:"Running · Everyday",
    price:145, compare:null, tag:"APMA accepted",
    variants:[{name:"Harbor Mist/Black",hex:"#9a9a96",fb:"grey",images:[IMG.hokaGrey]},{name:"Oat Milk/Barley",hex:"#e2d2bf",fb:"white",images:[IMG.hokaBeige]},{name:"Black/White",hex:"#1a1a1a",fb:"black",images:[IMG.hokaBlack]}],
    stock:{38:0,39:1,40:2,41:3,42:3,43:3,44:2,45:2,46:1,47:1,48:0,49:0},
    desc:"The ninth iteration of the award-winning Clifton franchise is lighter and more cushioned than ever before. Eliminating weight while adding 3mm in stack height, it delivers a revitalised underfoot experience with a responsive new foam and improved outsole design.",
    features:["Breathable engineered knit upper","Compression-moulded EVA foam midsole","Early stage MetaRocker™ for smooth transitions","J-Frame™ technology for stability","Durabrasion rubber outsole","Vegan and APMA accepted"],
    specs:[["Weight","8.70 oz (men's)"],["Heel-to-toe drop","5.00 mm"],["Stack height","Added 3 mm vs Clifton 8"],["Stability","Moderate (J-Frame)"],["Cushion","Plush"],["Item no.","1127895"]]
  },
  {
    id:4, brand:"New Balance", name:"Fresh Foam X 1080v13", category:"Running · Cushion",
    price:160, compare:null, tag:"Max cushion",
    variants:[{name:"Blue",hex:"#3f6fd1",fb:"navy",images:[IMG.nbBlue]},{name:"Black",hex:"#1a1a1a",fb:"black",images:[IMG.nbBlack]},{name:"White",hex:"#f0f0f0",fb:"white",images:[IMG.nbWhite]}],
    stock:{38:1,39:1,40:2,41:2,42:3,43:2,44:2,45:2,46:1,47:0,48:0,49:0},
    desc:"If we only made one running shoe, it would be the Fresh Foam X 1080. The unique combination of reliable comfort and high performance offers versatility that spans everyday to race day.",
    features:["Fresh Foam X midsole with ~3% bio-based content","Ndurance rubber outsole for durability","Breathable engineered mesh upper","Second-skin fit for structured support","Rocker profile for smooth transitions","Reflective accents"],
    specs:[["Weight","262.6 g (9.3 oz)"],["Drop","6 mm"],["Support","Neutral"],["Midsole","Fresh Foam X"],["Outsole","Ndurance rubber"],["Style","M1080V13"]]
  },
  {
    id:5, brand:"Brooks", name:"Ghost 15", category:"Running · Neutral",
    price:140, compare:null, tag:"Runner's World award",
    variants:[{name:"Black/White/Neon Yellow",hex:"#1a1a1a",fb:"black",images:[IMG.brCamo]},{name:"Blue/Green",hex:"#0f6b8f",fb:"navy",images:[IMG.brBlue]},{name:"Purple/Orange",hex:"#8c88b5",fb:"grey",images:[IMG.brPurple]}],
    stock:{38:1,39:2,40:2,41:3,42:3,43:2,44:2,45:1,46:1,47:0,48:0,49:0},
    desc:"Our best-selling running shoe features a trusted fit, and the signature smooth ride and soft cushioning that make it a runner favourite. The Ghost 15 is ready to take you from striding to gliding.",
    features:["DNA LOFT v2 cushioning for soft landings","Segmented Crash Pad for smooth transitions","Engineered air mesh upper with 3D Fit Print","Certified CarbonNeutral® product","APMA Seal of Acceptance","Runner's World 2023 Shoe Award"],
    specs:[["Weight","286.3 g (10.1 oz)"],["Midsole drop","12 mm"],["Support","Neutral"],["Midsole","DNA LOFT v2"],["Arch","Medium, High"],["Style","120380"]]
  }
];

/* Derive the colour arrays the rest of the code uses from the per-colour variants */
PRODUCTS.forEach(function(p){
  p.colors = p.variants.map(function(v){ return v.name; });
  p.colorHex = p.variants.map(function(v){ return v.hex; });
  p.fallbackColors = p.variants.map(function(v){ return v.fb; });
});
function vImgs(p, ci){ var v = p.variants[ci] || p.variants[0]; return v.images; }
function vImg(p, ci, ang){ var a = vImgs(p, ci); return a[ang] || a[0]; }
function stars(r){ var f = Math.round(r); return "\u2605\u2605\u2605\u2605\u2605".slice(0,f) + "\u2606\u2606\u2606\u2606\u2606".slice(0,5-f); }
function ratingHTML(p){ return p.rating ? '<div class="rate" aria-label="Rated ' + p.rating + ' out of 5"><span aria-hidden="true">' + stars(p.rating) + '</span> ' + p.rating + (p.reviews ? ' <small>(' + p.reviews + ')</small>' : '') + '</div>' : ''; }

var cart = [], drawerOpen = false, pdState = { pid:null, colorIdx:0, size:null, angle:0 };
var activeFilter = "all", activeSearch = "";
var cardTriggers = [], animReady = false;
var searchTimer;

function fmt(n){ return "$" + n; }
function stockInCart(pid,size){ return cart.filter(function(c){return c.pid===pid&&c.size===size;}).reduce(function(s,c){return s+c.qty;},0); }
function effectiveStock(p,size){ return (p.stock[size]||0) - stockInCart(p.id,size); }
function totalEffective(p){ return Object.keys(p.stock).reduce(function(s,sz){return s+effectiveStock(p,sz);},0); }
function stockClass(n){ return n<=0?"out":n<=5?"low":"ok"; }
function stockText(n){ return n<=0?"Sold out":n<=5?("Only "+n+" left"):"In stock"; }

/* ===== GRID ===== */
function renderGrid(){
  var grid = $("grid"); grid.innerHTML = "";
  var list = PRODUCTS.filter(function(p){
    var mb = activeFilter === "all" || p.brand === activeFilter;
    var q = activeSearch.toLowerCase();
    var ms = !q || (p.name.toLowerCase().indexOf(q) !== -1) || (p.brand.toLowerCase().indexOf(q) !== -1);
    return mb && ms;
  });
  if (!list.length) {
    grid.innerHTML = '<p style="color:var(--mute);grid-column:1/-1">No shoes match your filters.</p>';
  } else {
    list.forEach(function(p){ grid.appendChild(renderCard(p)); });
  }
  $("sum").textContent = list.length + " styles · from $" +
    Math.min.apply(null, list.map(function(p){return p.price;})) + " · EU 38–49";
  attachCardScroll();
}

function renderCard(p){
  var card = document.createElement("article"); card.className = "pc"; card.dataset.pid = p.id;
  var primary = p.colors[0], tot = totalEffective(p);
  var fb1 = shoeSVG(FALLBACK_COLORS[p.fallbackColors[0]]);
  var hasB = vImgs(p, 0).length > 1;
  card.dataset.ci = 0;
  
  card.innerHTML =
    '<div class="im" tabindex="0" role="button" aria-label="View ' + p.brand + ' ' + p.name + '">' +
      '<div class="tilt">' +
        '<img class="a" alt="' + p.brand + ' ' + p.name + ' in ' + primary + '" src="' + vImg(p,0,0) + '" loading="lazy" onerror="this.onerror=null;this.src=\'' + fb1 + '\'">' +
        '<img class="b" alt="" aria-hidden="true"' + (hasB ? ' src="' + vImg(p,0,1) + '"' : '') + ' loading="lazy" onerror="this.style.display=\'none\'">' +
      '</div><span class="tag">' + p.tag + '</span></div>' +
    '<div class="bd">' +
      '<div class="topline"><span class="brand">' + p.brand + '</span>' +
        '<span class="pr">$' + p.price + (p.compare?'<s>$'+p.compare+'</s>':'') + '</span></div>' +
      '<h3 class="title">' + p.name + '</h3>' +
      ratingHTML(p) +
      '<div class="meta">' + primary + '</div>' +
      '<div class="dots" role="group" aria-label="Colour"></div>' +
      '<div class="sk ' + stockClass(tot) + '">' + stockText(tot) + '</div>' +
      '<div class="buy"><select aria-label="Size"></select><button type="button">Add to cart</button></div>' +
      '<button class="qv" type="button">View details</button>' +
      '<div class="note" role="status" aria-live="polite"></div>' +
    '</div>';

  var dotsEl = card.querySelector(".dots");
  p.colors.forEach(function(cName, ci){
    var b = document.createElement("button"); b.type = "button";
    b.setAttribute("aria-pressed", ci===0?"true":"false");
    b.setAttribute("aria-label", cName);
    b.innerHTML = '<i style="background:' + p.colorHex[ci] + ';border:1px solid rgba(0,0,0,.15)"></i>';
    b.addEventListener("click", function(){
      dotsEl.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed","false");});
      b.setAttribute("aria-pressed","true");
      card.querySelector(".meta").textContent = cName;
      card.dataset.ci = ci;
      var a = card.querySelector("img.a"), bb = card.querySelector("img.b");
      var fb = shoeSVG(FALLBACK_COLORS[p.fallbackColors[ci]]);
      a.style.display = ""; a.src = vImg(p, ci, 0);
      a.alt = p.brand + " " + p.name + " in " + cName;
      a.onerror = function(){ this.onerror=null; this.src=fb; };
      if (vImgs(p, ci).length > 1) { bb.style.display = ""; bb.src = vImg(p, ci, 1); } else { bb.removeAttribute("src"); bb.style.display = "none"; }
    });
    dotsEl.appendChild(b);
  });

  var sel = card.querySelector("select");
  refreshCardStock(card, p);
  card.querySelector(".buy button").addEventListener("click", function(){
    if (!sel.value) return;
    var ci = parseInt(card.dataset.ci, 10) || 0;
    addToCart(p.id, parseInt(sel.value,10), ci);
    card.querySelector(".note").textContent = "Added EU " + sel.value + " in " + p.colors[ci] + ".";
    setTimeout(function(){ card.querySelector(".note").textContent = ""; }, 2400);
    refreshAll();
  });
  var im = card.querySelector(".im");
  im.addEventListener("click", function(){ openPD(p.id, parseInt(card.dataset.ci,10)||0); });
  im.addEventListener("keydown", function(e){ if (e.key==="Enter"||e.key===" ") { e.preventDefault(); openPD(p.id, parseInt(card.dataset.ci,10)||0); }});
  card.querySelector(".qv").addEventListener("click", function(){ openPD(p.id, parseInt(card.dataset.ci,10)||0); });
  if (fine && !rm) {
    var tilt = card.querySelector(".tilt");
    im.addEventListener("pointermove", function(e){
      var r = im.getBoundingClientRect();
      var x = (e.clientX-r.left)/r.width - 0.5, y = (e.clientY-r.top)/r.height - 0.5;
      tilt.style.transform = "rotateY(" + (x*12) + "deg) rotateX(" + (-y*12) + "deg) translateZ(18px)";
    });
    im.addEventListener("pointerleave", function(){ tilt.style.transform = ""; });
  }
  return card;
}

function refreshCardStock(card, p){
  var sel = card.querySelector("select"), prev = sel.value;
  var avail = Object.keys(p.stock).filter(function(s){return effectiveStock(p,s)>0;});
  sel.innerHTML = "";
  if (!avail.length) {
    var o0 = document.createElement("option"); o0.textContent = "Sold out"; sel.appendChild(o0);
    sel.disabled = true; card.querySelector(".buy button").disabled = true;
  } else {
    avail.forEach(function(s){ var o = document.createElement("option"); o.value = s; o.textContent = "EU " + s; sel.appendChild(o); });
    if (avail.indexOf(prev) !== -1) sel.value = prev;
    sel.disabled = false; card.querySelector(".buy button").disabled = false;
  }
  var tot = totalEffective(p);
  var sk = card.querySelector(".sk");
  sk.className = "sk " + stockClass(tot);
  sk.textContent = stockText(tot);
}

function attachCardScroll(){
  if (!A || !animReady) return;
  cardTriggers.forEach(function(st){ if (st && st.kill) st.kill(); });
  cardTriggers = [];
  var cards = gsap.utils.toArray(".pc");
  if (!cards.length) return;
  /* staggered, play-once reveal: cards slide up, the photo area wipes open, text follows */
  gsap.set(cards, { y: 56, opacity: 0 });
  cards.forEach(function(c){
    gsap.set(c.querySelector(".im"), { clipPath: "inset(0 0 100% 0)" });
    gsap.set(c.querySelectorAll(".bd > *"), { y: 14, opacity: 0 });
  });
  cardTriggers = ScrollTrigger.batch(cards, {
    start: "top 90%", once: true, interval: 0.1, batchMax: 4,
    onEnter: function(batch){
      gsap.to(batch, { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.12, clearProps: "transform,opacity" });
      batch.forEach(function(c, i){
        gsap.to(c.querySelector(".im"), { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "power3.inOut", delay: i*0.12, clearProps: "clipPath" });
        gsap.to(c.querySelectorAll(".bd > *"), { y: 0, opacity: 1, duration: 0.6, ease: "power2.out", stagger: 0.05, delay: 0.35 + i*0.12, clearProps: "transform,opacity" });
      });
    }
  });
}

/* ===== DETAIL ===== */
function openPD(pid, ci){
  pdState = { pid:pid, colorIdx:ci||0, size:null, angle:0 };
  renderPD();
  $("pdNote").textContent = "";
  $("pd").classList.add("on");
  $("pd").setAttribute("aria-hidden","false");
  document.body.classList.add("lock"); if (window.lenis) lenis.stop();
  $("pdClose").focus();
  if (A) {
    gsap.fromTo("#pdi", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" });
    gsap.fromTo("#pdt", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.1, ease: "power2.out" });
  }
}
function closePD(){
  $("pd").classList.remove("on");
  $("pd").setAttribute("aria-hidden","true");
  if (!drawerOpen) document.body.classList.remove("lock"); if (window.lenis) lenis.start();
  pdState.pid = null;
}
function fadePdImg(){ if (A) gsap.fromTo("#pdImg", { opacity:0, scale:.97 }, { opacity:1, scale:1, duration:.45, ease:"power2.out", clearProps:"opacity,transform" }); }
function renderPD(){
  var p = PRODUCTS.filter(function(x){return x.id===pdState.pid;})[0];
  if (!p) return;
  var cName = p.colors[pdState.colorIdx];
  var fb = shoeSVG(FALLBACK_COLORS[p.fallbackColors[pdState.colorIdx]]);
  
  $("pdImg").src = vImg(p, pdState.colorIdx, pdState.angle);
  $("pdImg").alt = p.brand + " " + p.name + " in " + cName + (vImgs(p, pdState.colorIdx).length > 1 ? " (view " + (pdState.angle+1) + ")" : "");
  var th = $("pdThumbs"); th.innerHTML = "";
  var imgsNow = vImgs(p, pdState.colorIdx);
  th.hidden = imgsNow.length < 2;
  imgsNow.forEach(function(u, ai){
    var tb = document.createElement("button"); tb.type = "button";
    tb.setAttribute("aria-label", "View " + (ai+1) + " of " + imgsNow.length);
    tb.setAttribute("aria-pressed", ai===pdState.angle ? "true" : "false");
    tb.innerHTML = '<img src="' + u + '" alt="" loading="lazy" onerror="this.onerror=null;this.src=\'' + fb + '\'">';
    tb.addEventListener("click", function(){ pdState.angle = ai; renderPD(); fadePdImg(); });
    th.appendChild(tb);
  });
  $("pdImg").onerror = function(){ this.onerror=null; this.src=fb; };
  
  $("pdCat").textContent = p.brand + " · " + p.category;
  $("pdn").textContent = p.name;
  $("pdPrice").innerHTML = '$' + p.price + (p.compare?'<s>$'+p.compare+'</s>':'');
  $("pdRate").innerHTML = ratingHTML(p);
  var tot = totalEffective(p);
  var sk = $("pdSk"); sk.className = "sk " + stockClass(tot); sk.textContent = stockText(tot);
  $("pdDesc").textContent = p.desc; $("pdCol").textContent = cName;

  var dots = $("pdDots"); dots.innerHTML = "";
  p.colors.forEach(function(c, i){
    var b = document.createElement("button"); b.type = "button";
    b.setAttribute("aria-pressed", i===pdState.colorIdx?"true":"false");
    b.setAttribute("aria-label", c);
    b.innerHTML = '<i style="background:' + p.colorHex[i] + ';border:1px solid rgba(0,0,0,.15)"></i>';
    b.addEventListener("click", function(){ pdState.colorIdx = i; pdState.angle = 0; renderPD(); fadePdImg(); });
    dots.appendChild(b);
  });

  var sizes = $("pdSizes"); sizes.innerHTML = "";
  for (var s = 38; s <= 49; s++) { (function(size){
    var b = document.createElement("button"); b.type = "button"; b.textContent = size;
    var eff = effectiveStock(p, size);
    if (eff <= 0) { b.disabled = true; b.title = "Sold out"; }
    b.setAttribute("aria-pressed", pdState.size===size?"true":"false");
    b.addEventListener("click", function(){ pdState.size = size; renderPD(); });
    sizes.appendChild(b);
  })(s); }

  var eff = pdState.size!=null?effectiveStock(p,pdState.size):0;
  var addBtn = $("pdAdd"), buyBtn = $("pdBuy");
  addBtn.disabled = pdState.size==null || eff<=0;
  buyBtn.disabled = pdState.size==null || eff<=0;
  addBtn.textContent = pdState.size==null ? "Select a size" : ("Add to cart — $" + p.price);
  buyBtn.textContent = pdState.size==null ? "Buy now" : ("Buy now — $" + p.price);

  $("pdFeat").innerHTML = p.features.map(function(f){return "<li>"+f+"</li>";}).join("");
  $("pdSpec").innerHTML = p.specs.map(function(kv){return "<dt>"+kv[0]+"</dt><dd>"+kv[1]+"</dd>";}).join("");
}

/* ===== CART ===== */
function addToCart(pid, size, ci){
  var ex = cart.filter(function(c){return c.pid===pid&&c.size===size&&c.colorIdx===ci;})[0];
  if (ex) ex.qty++; else cart.push({pid:pid,size:size,colorIdx:ci,qty:1});
}
function changeQty(i, delta){
  var c = cart[i]; if (!c) return;
  if (delta > 0) {
    var p = PRODUCTS.filter(function(x){return x.id===c.pid;})[0];
    if (effectiveStock(p, c.size) <= 0) return;
    c.qty++;
  } else { c.qty--; if (c.qty <= 0) cart.splice(i,1); }
  refreshAll();
}
function removeItem(i){ if (cart[i]) { cart.splice(i,1); refreshAll(); } }
function updateCounts(){
  var n = cart.reduce(function(s,c){return s+c.qty;},0);
  $("count").textContent = n; $("pdCount").textContent = n;
}
function renderCart(){
  var items = $("items");
  if (!cart.length) items.innerHTML = '<p class="empty">Your cart is empty.</p>';
  else {
    items.innerHTML = "";
    cart.forEach(function(c, i){
      var p = PRODUCTS.filter(function(x){return x.id===c.pid;})[0];
      var cName = p.colors[c.colorIdx];
      var fb = shoeSVG(FALLBACK_COLORS[p.fallbackColors[c.colorIdx]]);
      var el = document.createElement("div"); el.className = "it";
      el.innerHTML =
        '<img src="' + vImg(p, c.colorIdx, 0) + '" alt="" onerror="this.onerror=null;this.src=\'' + fb + '\'">' +
        '<div><b>' + p.brand + ' ' + p.name + '</b><small>' + cName + ' · EU ' + c.size + '</small>' +
          '<div class="q"><button type="button" data-act="dec" aria-label="Decrease">&minus;</button>' +
          '<span>' + c.qty + '</span><button type="button" data-act="inc" aria-label="Increase">+</button></div></div>' +
        '<div style="text-align:right"><div>' + fmt(p.price * c.qty) + '</div>' +
          '<button class="rm" type="button" data-act="rm">Remove</button></div>';
      el.querySelector('[data-act="inc"]').addEventListener("click", function(){ changeQty(i, 1); });
      el.querySelector('[data-act="dec"]').addEventListener("click", function(){ changeQty(i, -1); });
      el.querySelector('[data-act="rm"]').addEventListener("click", function(){ removeItem(i); });
      items.appendChild(el);
    });
  }
  var sub = cart.reduce(function(s,c){
    var p = PRODUCTS.filter(function(x){return x.id===c.pid;})[0];
    return s + p.price * c.qty;
  }, 0);
  $("sub").textContent = fmt(sub);
  $("co").disabled = !cart.length;
}
function openCart(){ drawerOpen = true; $("drawer").classList.add("on"); $("drawer").setAttribute("aria-hidden","false"); $("scrim").classList.add("on"); document.body.classList.add("lock"); if (window.lenis) lenis.stop(); $("closeCart").focus(); }
function closeCart(){ drawerOpen = false; $("drawer").classList.remove("on"); $("drawer").setAttribute("aria-hidden","true"); $("scrim").classList.remove("on"); if (pdState.pid === null) document.body.classList.remove("lock"); if (window.lenis) lenis.start(); }
function refreshAll(){
  document.querySelectorAll(".pc").forEach(function(card){
    var pid = Number(card.dataset.pid);
    var p = PRODUCTS.filter(function(x){return x.id===pid;})[0];
    if (p) refreshCardStock(card, p);
  });
  if (pdState.pid !== null) renderPD();
  updateCounts(); renderCart();
}

/* ===== 3D HERO ===== */
function setupHero3D(){
  if (!window.THREE || !window.GLTFLoader || !window.BLUE_VANS_GLB) return;
  var raw = window.BLUE_VANS_GLB;
  if (typeof raw !== "string" || raw.length < 1000) return;
  try {
    var bin = atob(raw);
    var bytes = new Uint8Array(bin.length);
    for (var i=0; i<bin.length; i++) bytes[i] = bin.charCodeAt(i);
    var canvas = $("hero3d");
    var renderer = new THREE.WebGLRenderer({canvas:canvas, antialias:true, alpha:true});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0, 5);
    scene.add(new THREE.AmbientLight(0xffffff, 0.8));
    var d1 = new THREE.DirectionalLight(0xffffff, 1.1); d1.position.set(3, 5, 4); scene.add(d1);
    var d2 = new THREE.DirectionalLight(0xffffff, 0.5); d2.position.set(-3, -2, -2); scene.add(d2);
    var loader = new THREE.GLTFLoader();
    loader.parse(bytes.buffer, "", function(gltf){
      var model = gltf.scene;
      var box = new THREE.Box3().setFromObject(model);
      var size = box.getSize(new THREE.Vector3());
      var center = box.getCenter(new THREE.Vector3());
      model.position.sub(center);
      var maxDim = Math.max(size.x, size.y, size.z) || 1;
      model.scale.setScalar(3.2 / maxDim);
      var group = new THREE.Group(); group.add(model);
      group.rotation.y = -0.4; scene.add(group);
      var mx = 0, my = 0, tx = 0, ty = 0;
      window.addEventListener("pointermove", function(e){
        mx = (e.clientX / window.innerWidth) * 2 - 1;
        my = (e.clientY / window.innerHeight) * 2 - 1;
      });
      var clock = new THREE.Clock();
      function animate(){
        var t = clock.getElapsedTime();
        tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
        group.rotation.y = -0.4 + tx * 0.7 + Math.sin(t*0.4) * 0.15;
        group.rotation.x = -ty * 0.3;
        group.position.y = Math.sin(t*0.7) * 0.08;
        renderer.render(scene, camera);
        requestAnimationFrame(animate);
      }
      function resize(){
        var w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
      }
      if (window.ResizeObserver) new ResizeObserver(resize).observe(canvas);
      window.addEventListener("resize", resize);
      resize(); animate();
      document.body.classList.add("m3ready");
    }, function(err){ console.warn("[3D] GLB parse failed:", err); });
  } catch(e) { console.warn("[3D] setup failed:", e); }
}

/* ===== PRELOADER ===== */
function finishPreload(){
  var pre = $("pre");
  if (pre && pre.parentNode) pre.parentNode.removeChild(pre);
  document.body.classList.remove("lock"); if (window.lenis) lenis.start();
}
function runPreloader(){
  if (!A) { finishPreload(); return; }
  var n = $("n"), pre = $("pre"), obj = { v:0 };
  gsap.to(obj, {
    v:100, duration:1.6, ease:"power2.inOut",
    onUpdate: function(){ n.textContent = Math.round(obj.v); },
    onComplete: function(){ gsap.to(pre, { yPercent:-100, duration:0.7, ease:"power3.inOut", onComplete: finishPreload }); }
  });
}

/* ===== LENIS ===== */
var lenis = null;
function setupLenis(){
  if (!window.Lenis || rm || !A) return;
  lenis = new Lenis({ duration:1.1, smoothWheel:true });
  lenis.on("scroll", function(){ ScrollTrigger.update(); });
  gsap.ticker.add(function(time){ lenis.raf(time * 1000); });
  gsap.ticker.lagSmoothing(0);
}

/* ===== ANIMATIONS ===== */
function runAnimations(){
  if (!A) return;

  gsap.to("#progress", {
    scaleX: 1, transformOrigin: "left center", ease: "none",
    scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: 0.3 }
  });

  gsap.from(".ln > span", { yPercent: 110, duration: 1.1, stagger: 0.12, ease: "power3.out", delay: 0.15 });

  gsap.to("#hi", {
    rotationY: 360, rotationX: 18, translateZ: -300, yPercent: -20, scale: 0.85, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1 }
  });
  gsap.to("#mask", {
    translateZ: -400, opacity: 0, rotationX: -15, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "70% top", scrub: 1 }
  });
  gsap.to("#hrow", {
    translateZ: -200, opacity: 0, ease: "none",
    scrollTrigger: { trigger: "#hero", start: "top top", end: "80% top", scrub: 1 }
  });

  if (window.innerWidth > 820) {
    var sts = gsap.utils.toArray(".st");
    var spImgs = gsap.utils.toArray("#sp img");
    gsap.set(sts, { autoAlpha: 0, rotationY: -90, translateZ: -900 });
    gsap.set(sts[0], { autoAlpha: 1, rotationY: 0, translateZ: 0 });
    gsap.set(spImgs, { autoAlpha: 0 });
    gsap.set(spImgs[0], { autoAlpha: 1 });

    var tl = gsap.timeline({
      scrollTrigger: { trigger: "#story", start: "top top", end: "+=280%", scrub: 1, pin: true, anticipatePin: 1 }
    });
    tl.to("#bar", { scaleX: 1, ease: "none", duration: 6 }, 0);
    tl.to(sts[0], { rotationY: 90, translateZ: -900, autoAlpha: 0, duration: 1.2, ease: "power2.inOut" }, 1);
    tl.to(spImgs[0], { rotationY: -90, translateZ: -900, autoAlpha: 0, duration: 1.2, ease: "power2.inOut" }, 1);
    tl.fromTo(sts[1], { rotationY: -90, translateZ: -900, autoAlpha: 0 },
      { rotationY: 0, translateZ: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 1.6);
    tl.fromTo(spImgs[1], { rotationY: 90, translateZ: -900, autoAlpha: 0 },
      { rotationY: 0, translateZ: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 1.6);
    tl.to(sts[1], { rotationY: 90, translateZ: -900, autoAlpha: 0, duration: 1.2, ease: "power2.inOut" }, 3.6);
    tl.to(spImgs[1], { rotationY: -90, translateZ: -900, autoAlpha: 0, duration: 1.2, ease: "power2.inOut" }, 3.6);
    tl.fromTo(sts[2], { rotationY: -90, translateZ: -900, autoAlpha: 0 },
      { rotationY: 0, translateZ: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 4.2);
    tl.fromTo(spImgs[2], { rotationY: 90, translateZ: -900, autoAlpha: 0 },
      { rotationY: 0, translateZ: 0, autoAlpha: 1, duration: 1.2, ease: "power2.out" }, 4.2);
  }

  gsap.fromTo("#sh", { rotationX: -25, translateZ: -200, opacity: 0 },
    { rotationX: 0, translateZ: 0, opacity: 1, duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: "#show", start: "top 80%", once: true } });

  gsap.to("#mqt", { xPercent: -50, duration: 24, ease: "none", repeat: -1 });
  gsap.fromTo("#mqt", { rotationX: -20, translateZ: -300 },
    { rotationX: 0, translateZ: 0, ease: "none",
      scrollTrigger: { trigger: "#mq", start: "top bottom", end: "top 30%", scrub: 1 } });

  gsap.fromTo(".fg > div", { rotationX: -18, translateZ: -150, opacity: 0 },
    { rotationX: 0, translateZ: 0, opacity: 1, duration: 0.9, stagger: 0.15, ease: "power3.out",
      scrollTrigger: { trigger: ".fg", start: "top 85%", once: true } });
  gsap.fromTo("#word", { rotationX: -25, translateZ: -400, opacity: 0 },
    { rotationX: 0, translateZ: 0, opacity: 1, duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: "#word", start: "top 90%", once: true } });

  /* ---- UPGRADE: extra lower-page motion (play once, transform/opacity only) ---- */
  gsap.from(".sh p", { y: 24, opacity: 0, duration: 0.9, delay: 0.25, ease: "power2.out",
    scrollTrigger: { trigger: "#show", start: "top 80%", once: true } });
  gsap.from(".search-wrap", { y: 28, opacity: 0, duration: 0.8, ease: "power2.out", clearProps: "transform,opacity",
    scrollTrigger: { trigger: ".search-wrap", start: "top 92%", once: true } });
  gsap.fromTo(".sh h2", { yPercent: 8 }, { yPercent: -8, ease: "none",
    scrollTrigger: { trigger: "#show", start: "top bottom", end: "bottom top", scrub: 0.6 } });
  gsap.fromTo("#mqt", { yPercent: 4 }, { yPercent: -4, ease: "none",
    scrollTrigger: { trigger: "#mq", start: "top bottom", end: "bottom top", scrub: 0.6 } });
  gsap.fromTo("#word", { yPercent: 14 }, { yPercent: 0, ease: "none",
    scrollTrigger: { trigger: "footer", start: "top bottom", end: "bottom bottom", scrub: 0.6 } });
  gsap.from(".legal, .credit", { y: 20, opacity: 0, duration: 0.8, stagger: 0.12, ease: "power2.out",
    scrollTrigger: { trigger: ".legal", start: "top 98%", once: true } });
  gsap.utils.toArray(".fg h3").forEach(function(h){
    gsap.from(h, { x: -24, opacity: 0, duration: 0.8, ease: "power3.out",
      scrollTrigger: { trigger: h, start: "top 92%", once: true } });
  });

  if (fine) {
    document.querySelectorAll(".mag").forEach(function(el){
      var inner = el.querySelector("span") || el;
      el.addEventListener("pointermove", function(e){
        var r = el.getBoundingClientRect();
        var x = (e.clientX - r.left - r.width/2) * 0.25;
        var y = (e.clientY - r.top - r.height/2) * 0.35;
        gsap.to(inner, {x:x, y:y, duration:0.4});
      });
      el.addEventListener("pointerleave", function(){
        gsap.to(inner, {x:0, y:0, duration:0.6, ease:"elastic.out(1,0.4)"});
      });
    });
  }
}

/* ===== WIRE ===== */
function wireUp(){
  $("openCart").addEventListener("click", openCart);
  $("pdCart").addEventListener("click", openCart);
  $("closeCart").addEventListener("click", closeCart);
  $("scrim").addEventListener("click", closeCart);
  $("pdClose").addEventListener("click", closePD);

  $("search").addEventListener("input", function(e){
    clearTimeout(searchTimer);
    var val = e.target.value;
    searchTimer = setTimeout(function(){ activeSearch = val; renderGrid(); }, 200);
  });
  $("filterBrand").addEventListener("change", function(e){ activeFilter = e.target.value; renderGrid(); });

  $("pdAdd").addEventListener("click", function(){
    if (pdState.pid == null || pdState.size == null) return;
    var p = PRODUCTS.filter(function(x){return x.id===pdState.pid;})[0];
    addToCart(p.id, pdState.size, pdState.colorIdx);
    $("pdNote").textContent = "Added EU " + pdState.size + " in " + p.colors[pdState.colorIdx] + ".";
    setTimeout(function(){ $("pdNote").textContent = ""; }, 2400);
    refreshAll();
  });
  $("pdBuy").addEventListener("click", function(){
    if (pdState.pid == null || pdState.size == null) return;
    var p = PRODUCTS.filter(function(x){return x.id===pdState.pid;})[0];
    addToCart(p.id, pdState.size, pdState.colorIdx);
    closePD();
    openCart();
    $("done").textContent = "Added to cart — this is a demo, no payment is taken.";
    setTimeout(function(){ $("done").textContent = ""; }, 4000);
    refreshAll();
  });
  $("co").addEventListener("click", function(){
    if (!cart.length) return;
    $("done").textContent = "This is a demo — no order was placed.";
    cart = []; refreshAll();
    setTimeout(function(){ $("done").textContent = ""; }, 4000);
  });
  $("reset").addEventListener("click", function(){
    cart = []; refreshAll();
    $("done").textContent = "Demo stock and cart have been reset.";
    setTimeout(function(){ $("done").textContent = ""; }, 3000);
  });
  $("nl").addEventListener("submit", function(e){
    e.preventDefault();
    var em = $("em"), msg = $("nlm"), v = em.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { msg.textContent = "Please enter a valid email address."; return; }
    msg.textContent = "Thanks — you're on the list.";
    em.value = "";
  });
  document.querySelectorAll("[data-go]").forEach(function(a){
    a.addEventListener("click", function(e){
      e.preventDefault();
      var t = document.querySelector(a.dataset.go);
      if (!t) return;
      if (lenis) lenis.scrollTo(t); else t.scrollIntoView({behavior:"smooth", block:"start"});
    });
  });
  document.addEventListener("keydown", function(e){
    if (e.key !== "Escape") return;
    if (drawerOpen) closeCart();
    else if (pdState.pid !== null) closePD();
  });
}

/* ===== INIT ===== */
function init(){
  renderGrid(); updateCounts(); renderCart(); wireUp();
  setupLenis(); runPreloader(); runAnimations(); animReady = true; attachCardScroll();
  if (A) setTimeout(setupHero3D, 400); else setupHero3D();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
else init();
})();

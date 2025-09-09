(function(){
  const fmt = (n)=> Number(n).toFixed(2);

  const cart = JSON.parse(localStorage.getItem("cart")||"{}");
  const wishlist = JSON.parse(localStorage.getItem("wishlist")||"[]");

  const cartTotalEl = document.querySelector("[data-cart-total]");
  const cartItemsEl = document.querySelector("[data-cart-items]");
  const wishlistCountEl = document.querySelector("[data-wishlist-count] .badge");

  function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); }
  function saveWishlist(){ localStorage.setItem("wishlist", JSON.stringify(wishlist)); }
  function updateSummary(){
    const items = Object.values(cart);
    const total = items.reduce((s, it)=> s + it.price*it.qty, 0);
    const count = items.reduce((s, it)=> s + it.qty, 0);
    if(cartTotalEl) cartTotalEl.textContent = fmt(total);
    if(cartItemsEl) cartItemsEl.textContent = `${count} items`;
    if(wishlistCountEl) wishlistCountEl.textContent = String(wishlist.length);
  }

  function addToCart(prod){
    if(!cart[prod.id]) cart[prod.id] = { ...prod, qty:0 };
    cart[prod.id].qty += 1;
    saveCart();
    updateSummary();
  }
  function toggleWishlist(prod){
    const idx = wishlist.indexOf(prod.id);
    if(idx === -1) wishlist.push(prod.id); else wishlist.splice(idx,1);
    saveWishlist();
    updateSummary();
  }

  function productCard(prod){
    const el = document.createElement("div");
    el.className = "card";
    el.innerHTML = `
      <div class="thumb" style="background-image:url('${prod.img}');background-size:cover;background-position:center"></div>
      <div class="body">
        <div class="title">${prod.title}</div>
        <div class="price">${fmt(prod.price)}DHS</div>
        <div class="actions" style="margin-top:8px; display:flex; gap:8px;">
          <button class="btn" data-add>Add to Cart</button>
          <button class="btn" data-wish>♡</button>
        </div>
      </div>`;
    el.querySelector("[data-add]").addEventListener("click", ()=> addToCart(prod));
    el.querySelector("[data-wish]").addEventListener("click", ()=> toggleWishlist(prod));
    return el;
  }

  // New Arrivals carousel
  const carousel = document.querySelector("[data-carousel]");
  if(carousel){
    DEMO_PRODUCTS.slice(0,4).forEach(p=> carousel.appendChild(productCard(p)));
    const prev = document.querySelector("[data-ca-prev]");
    const next = document.querySelector("[data-ca-next]");
    if(prev) prev.addEventListener("click", ()=> carousel.scrollBy({left:-400, behavior:"smooth"}));
    if(next) next.addEventListener("click", ()=> carousel.scrollBy({left:400, behavior:"smooth"}));
  }

  // Featured grid defaults
  const grid = document.querySelector("[data-product-grid]");
  function renderGrid(source){
    if(!grid) return;
    grid.innerHTML='';
    source.forEach(p=> grid.appendChild(productCard(p)));
  }
  renderGrid(DEMO_PRODUCTS);

  // Tabs
  document.querySelectorAll(".tab").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      document.querySelectorAll(".tab").forEach(b=> b.classList.remove("active"));
      btn.classList.add("active");
      renderGrid(btn.dataset.tab==='featured' ? DEMO_PRODUCTS : DEMO_PRODUCTS.slice().reverse());
    });
  });

  // Vintage list
  const vlist = document.querySelector("[data-vintage-list]");
  if(vlist){
    VINTAGE_PRODUCTS.forEach(v=>{
      const li = document.createElement("li");
      li.innerHTML = `<img src="${v.img}" alt=""/><div><div>${v.title}</div><div style="font-weight:700">${fmt(v.price)}DHS</div></div>`;
      vlist.appendChild(li);
    });
  }

  updateSummary();
})();

const products = [
  {id:"NK-RN001",name:"NIKEN Runner One",category:"Giày thể thao",type:"shoe",price:1290000,label:"BEST SELLER"},
  {id:"NK-TS002",name:"NIKEN Essential Tee",category:"Áo thể thao",type:"shirt",price:390000,label:"NEW"},
  {id:"NK-PT003",name:"NIKEN Motion Pants",category:"Quần thể thao",type:"pants",price:690000,label:""},
  {id:"NK-BG004",name:"NIKEN Everyday Bag",category:"Phụ kiện",type:"bag",price:590000,label:""},
  {id:"NK-RN005",name:"NIKEN Pace Runner",category:"Giày thể thao",type:"shoe",price:1490000,label:"NEW"},
  {id:"NK-TS006",name:"NIKEN Core Training",category:"Áo thể thao",type:"shirt",price:450000,label:""},
  {id:"NK-PT007",name:"NIKEN Urban Jogger",category:"Quần thể thao",type:"pants",price:750000,label:""},
  {id:"NK-AC008",name:"NIKEN Sport Cap",category:"Phụ kiện",type:"bag",price:290000,label:""}
];
const money = n => new Intl.NumberFormat("vi-VN").format(n) + "₫";
const readCart = () => { try{return JSON.parse(localStorage.getItem("niken-cart")||"[]")}catch{return []} };
const saveCart = cart => {localStorage.setItem("niken-cart",JSON.stringify(cart));updateCartCount();renderCartPreview()};
function updateCartCount(){
  const count=readCart().reduce((sum,item)=>sum+item.qty,0);
  document.querySelectorAll("[data-cart-count]").forEach(el=>el.textContent=count);
}
function addToCart(id){
  const product=products.find(p=>p.id===id);if(!product)return;
  const cart=readCart();const existing=cart.find(i=>i.id===id);
  if(existing)existing.qty++;else cart.push({id,qty:1});
  saveCart(cart);
  alert(`${product.name} đã được thêm vào giỏ hàng mẫu. Để nhận đơn hàng thật, cần tích hợp giỏ hàng và thanh toán của Haravan.`);
}
function productCard(p){
  return `<article class="product-card">
    <div class="product-image ${p.type}">${p.label?`<span class="tag">${p.label}</span>`:""}</div>
    <div class="product-info"><h3>${p.name}</h3><p>${p.category}</p><span class="price">${money(p.price)}</span>
    <button class="add-btn" data-add="${p.id}">THÊM VÀO GIỎ</button></div>
  </article>`;
}
function renderProducts(){
  const grid=document.querySelector("[data-products]");if(!grid)return;
  const search=(document.querySelector("[data-search]")?.value||"").toLowerCase();
  const category=document.querySelector("[data-category]")?.value||"all";
  const filtered=products.filter(p=>(category==="all"||p.category===category)&&(`${p.name} ${p.category}`).toLowerCase().includes(search));
  grid.innerHTML=filtered.length?filtered.map(productCard).join(""):'<div class="empty-state">Không tìm thấy sản phẩm phù hợp.</div>';
}
function renderCartPreview(){
  const target=document.querySelector("[data-cart-preview]");if(!target)return;
  const cart=readCart();
  if(!cart.length){target.innerHTML='<div class="empty-state">Giỏ hàng mẫu đang trống.</div>';return}
  target.innerHTML=cart.map(item=>{const p=products.find(x=>x.id===item.id);return `<p>${p.name} × ${item.qty} — ${money(p.price*item.qty)}</p>`}).join("");
}
function header(){
 return `<div class="announcement">BỘ SƯU TẬP MỚI · KHÁM PHÁ PHONG CÁCH CỦA BẠN</div>
 <header class="site-header"><div class="container header-inner">
 <button class="menu-toggle" aria-label="Mở menu" aria-expanded="false">☰</button>
 <a class="logo" href="index.html" aria-label="NIKEN trang chủ">NIKEN<span>.</span></a>
 <nav class="main-nav" aria-label="Điều hướng chính">
 <a href="index.html" data-page="home">TRANG CHỦ</a>
 <a href="about.html" data-page="about">GIỚI THIỆU</a>
 <a href="products.html" data-page="products">SẢN PHẨM & DỊCH VỤ</a>
 <a href="returns.html" data-page="returns">CHÍNH SÁCH ĐỔI TRẢ</a>
 <a href="privacy.html" data-page="privacy">CHÍNH SÁCH BẢO MẬT</a>
 </nav><div class="header-actions"><a class="cart-link" href="products.html#cart">GIỎ HÀNG <span class="cart-count" data-cart-count>0</span></a></div>
 </div></header>`;
}
function footer(){
 return `<footer class="site-footer"><div class="container"><div class="footer-grid">
 <div class="footer-brand"><a class="logo" href="index.html">NIKEN<span>.</span></a><p>MOVE BEYOND LIMITS. Thời trang hiện đại dành cho nhịp sống năng động.</p></div>
 <div class="footer-col"><h3>KHÁM PHÁ</h3><a href="index.html">Trang chủ</a><a href="about.html">Giới thiệu</a><a href="products.html">Sản phẩm & dịch vụ</a></div>
 <div class="footer-col"><h3>CHÍNH SÁCH</h3><a href="returns.html">Đổi trả</a><a href="privacy.html">Bảo mật</a></div>
 <div class="footer-col"><h3>LIÊN HỆ</h3><a href="mailto:hello@niken.example">Email hỗ trợ (cần cập nhật)</a><a href="products.html">Khám phá sản phẩm</a></div>
 </div><div class="footer-bottom"><span>© <span data-year></span> NIKEN. Nội dung thuộc NIKEN.</span><span>THIẾT KẾ TỐI GIẢN · TRẢI NGHIỆM HIỆN ĐẠI</span></div></div></footer>`;
}
document.addEventListener("DOMContentLoaded",()=>{
 document.querySelector("[data-header]")?.insertAdjacentHTML("afterbegin",header());
 document.querySelector("[data-footer]")?.insertAdjacentHTML("afterbegin",footer());
 const current=document.body.dataset.page;
 document.querySelectorAll(`[data-page="${current}"]`).forEach(a=>a.setAttribute("aria-current","page"));
 document.querySelectorAll("[data-year]").forEach(el=>el.textContent=new Date().getFullYear());
 updateCartCount();renderProducts();renderCartPreview();
 document.addEventListener("click",e=>{
   const add=e.target.closest("[data-add]");if(add)addToCart(add.dataset.add);
   const toggle=e.target.closest(".menu-toggle");if(toggle){const nav=document.querySelector(".main-nav");const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.textContent=open?"×":"☰"}
 });
 document.querySelector("[data-search]")?.addEventListener("input",renderProducts);
 document.querySelector("[data-category]")?.addEventListener("change",renderProducts);
});

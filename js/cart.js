layout('cart');
const main=document.getElementById('main');
function totals(){
  const rows=Store.cart().map(row=>({...row,product:getProduct(row.id)})).filter(row=>row.product);
  const subtotal=rows.reduce((sum,row)=>sum+row.product.originalPrice*row.qty,0);
  const savings=rows.reduce((sum,row)=>sum+(row.product.originalPrice-row.product.price)*row.qty,0);
  const discountedSubtotal=subtotal-savings;
  const shipping=!rows.length||discountedSubtotal>=2000?0:99;
  return {rows,subtotal,savings,discountedSubtotal,shipping,total:discountedSubtotal+shipping};
}
function renderCart(){
  const {rows,subtotal,savings,discountedSubtotal,shipping,total}=totals();
  main.innerHTML=`<div class="wrap"><div class="page-title"><div class="eyebrow">Your picks</div><h2>Your shopping bag</h2><p>${rows.reduce((sum,row)=>sum+row.qty,0)} items ready for a new home</p></div>${rows.length?`<div class="cart-layout"><div class="cart-list">${rows.map(row=>`<div class="cart-row"><a href="product-details.html?id=${row.id}"><img src="${row.product.image}" alt="${row.product.name}"></a><div><div class="category-label">${row.product.category}</div><a href="product-details.html?id=${row.id}"><b>${row.product.name}</b></a><p>${money(row.product.price)} each</p><div class="row-tools"><button data-qty="${row.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${row.qty}</span><button data-qty="${row.id}" data-change="1" aria-label="Increase quantity">+</button><button class="remove" data-remove="${row.id}" aria-label="Remove ${row.product.name}">Remove</button></div></div><b class="price">${money(row.product.price*row.qty)}</b></div>`).join('')}<p><a class="text-link" href="products.html">← Keep exploring</a></p></div><aside class="summary"><h3>Order summary</h3><div class="sum-line"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="sum-line"><span>Discount</span><span style="color:var(--green)">−${money(savings)}</span></div><div class="sum-line"><span>Shipping</span><span>${shipping?money(shipping):'Free'}</span></div>${discountedSubtotal>0&&discountedSubtotal<2000?`<p>You're ${money(2000-discountedSubtotal)} away from free shipping.</p>`:''}<div class="sum-line sum-total"><span>Total</span><span>${money(total)}</span></div><a class="btn" href="checkout.html">Continue to checkout →</a><p style="font-size:11px;text-align:center">Demo checkout · No real payment is processed</p></aside></div>`:`<div class="empty"><div class="emoji">♧</div><h3>Your bag is taking a little break</h3><p>When you find something you love, it’ll be waiting here.</p><a class="btn" href="products.html">Explore the shop</a></div>`}</div>`;
  main.querySelectorAll('[data-qty]').forEach(button=>button.onclick=()=>{
    const cart=Store.cart(),row=cart.find(item=>item.id===button.dataset.qty),product=getProduct(button.dataset.qty);
    row.qty=Math.max(1,Math.min(product.stock,row.qty+Number(button.dataset.change)));
    Store.setCart(cart);updateBadges();renderCart();
  });
  main.querySelectorAll('[data-remove]').forEach(button=>button.onclick=()=>{
    Store.setCart(Store.cart().filter(row=>row.id!==button.dataset.remove));
    updateBadges();renderCart();toast('Item removed from your bag');
  });
}
renderCart();

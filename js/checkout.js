layout('checkout');
const main=document.getElementById('main');
let submitting=false;
const cartItems=()=>Store.cart().map(row=>({...row,product:getProduct(row.id)})).filter(row=>row.product);
function checkoutTotals(){
  const items=cartItems();
  const subtotal=items.reduce((sum,row)=>sum+row.qty*row.product.originalPrice,0);
  const savings=items.reduce((sum,row)=>sum+row.qty*(row.product.originalPrice-row.product.price),0);
  const discountedSubtotal=subtotal-savings;
  const shipping=!items.length||discountedSubtotal>=2000?0:99;
  return {items,subtotal,savings,discountedSubtotal,shipping,total:discountedSubtotal+shipping};
}
function showCheckout(){
  const {items,subtotal,savings,discountedSubtotal,shipping,total}=checkoutTotals();
  if(!items.length){main.innerHTML=`<div class="wrap page-title"><div class="empty"><h3>Your bag is empty</h3><p>Add something to your bag before checkout.</p><a class="btn" href="products.html">Browse products</a></div></div>`;return}
  const profile=Store.profile();
  main.innerHTML=`<div class="wrap"><div class="page-title"><div class="eyebrow">Almost yours</div><h2>Checkout</h2><p>Just a few details and you’re all set.</p></div><form id="checkout-form" class="checkout-layout" novalidate><div><section class="panel"><h3>Delivery details</h3><div class="form-grid"><div class="field"><label for="full-name">Full name</label><input id="full-name" name="name" required minlength="2" autocomplete="name" value="${escapeHTML(profile.name||'')}"></div><div class="field"><label for="email">Email</label><input id="email" name="email" type="email" required autocomplete="email" value="${escapeHTML(profile.email||'')}"></div><div class="field"><label for="phone">Phone number</label><input id="phone" name="phone" type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}" required autocomplete="tel" placeholder="10 digit phone number" value="${escapeHTML(profile.phone||'')}"></div><div class="field"><label for="pin">PIN code</label><input id="pin" name="pin" inputmode="numeric" pattern="[0-9]{6}" required autocomplete="postal-code" placeholder="6 digit PIN code" value="${escapeHTML(profile.pin||'')}"></div><div class="field full"><label for="address">Address</label><textarea id="address" name="address" rows="2" required minlength="5" autocomplete="street-address">${escapeHTML(profile.address||'')}</textarea></div><div class="field"><label for="city">City</label><input id="city" name="city" required autocomplete="address-level2" value="${escapeHTML(profile.city||'')}"></div><div class="field"><label for="state">State</label><input id="state" name="state" required autocomplete="address-level1" value="${escapeHTML(profile.state||'')}"></div></div></section><section class="panel"><h3>Payment method</h3><label class="radio-row"><input type="radio" name="payment" value="Cash on Delivery" checked> Cash on Delivery <span style="color:var(--muted)">· demo</span></label><label class="radio-row"><input type="radio" name="payment" value="Online Payment (simulation)"> Online Payment <span style="color:var(--muted)">· simulated, no payment details needed</span></label><p style="font-size:12px">This is a student demo. No real payment is taken, and card details are never requested.</p></section><p class="notice" id="form-error" role="alert"></p><button class="btn" type="submit">Place demo order · ${money(total)}</button></div><aside class="summary"><h3>Your order</h3>${items.map(row=>`<div class="sum-line"><span>${row.product.name} × ${row.qty}</span><b>${money(row.product.price*row.qty)}</b></div>`).join('')}<div class="sum-line"><span>Subtotal</span><span>${money(subtotal)}</span></div><div class="sum-line"><span>Discount</span><span style="color:var(--green)">−${money(savings)}</span></div><div class="sum-line"><span>Shipping</span><span>${shipping?money(shipping):'Free'}</span></div><div class="sum-line sum-total"><span>Total</span><span>${money(total)}</span></div><a href="cart.html" class="text-link">Edit bag</a></aside></form></div>`;
  document.getElementById('checkout-form').onsubmit=event=>{
    event.preventDefault();
    if(submitting)return;
    const form=event.currentTarget,error=document.getElementById('form-error');
    if(!form.checkValidity()){form.reportValidity();error.textContent='Please check each required field and try again.';return}
    submitting=true;
    const submitButton=form.querySelector('button[type="submit"]');
    submitButton.disabled=true;
    const data=new FormData(form),orderId=`SS-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
    const order={id:orderId,date:new Date().toISOString(),status:'Order Placed',customer:{name:data.get('name'),email:data.get('email'),phone:data.get('phone'),address:data.get('address'),city:data.get('city'),state:data.get('state'),pin:data.get('pin')},items:items.map(row=>({id:row.id,name:row.product.name,price:row.product.price,qty:row.qty,image:row.product.image})),subtotal,savings,shipping,total,payment:data.get('payment')};
    Store.setProfile(order.customer);
    if(!Store.setOrders([order,...Store.orders()])){
      submitting=false;submitButton.disabled=false;
      error.textContent='This browser could not save the demo order. Check LocalStorage settings and try again.';
      return;
    }
    const cartCleared=Store.setCart([]);updateBadges();
    main.innerHTML=`<div class="wrap page-title"><div class="empty" style="max-width:700px;margin:25px auto"><div class="emoji">✓</div><div class="eyebrow">Order placed</div><h2>Thanks, ${escapeHTML(order.customer.name.split(' ')[0])}!</h2><p>Your demo order <b>${escapeHTML(orderId)}</b> is confirmed. We’ve saved it in your order history.</p><p>Total: <b>${money(total)}</b> · ${escapeHTML(order.payment)}</p>${cartCleared?'':'<p class="notice">Your order is saved, but this browser could not clear the bag. Review it before your next checkout.</p>'}<a class="btn" href="orders.html">View your orders</a> <a class="btn light" href="products.html">Keep exploring</a></div></div>`;
    window.scrollTo(0,0);
  };
}
showCheckout();

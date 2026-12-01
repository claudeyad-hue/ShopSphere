layout('wishlist');
const main=document.getElementById('main');
function renderWishlist(){
  const list=Store.wishlist().map(getProduct).filter(Boolean);
  main.innerHTML=`<div class="wrap"><div class="page-title"><div class="eyebrow">Saved for later</div><h2>Your wishlist</h2><p>Good things you’ve had your eye on.</p></div>${list.length?'<div class="grid" id="wish-grid"></div>':'<div class="empty"><div class="emoji">♡</div><h3>Your wishlist is waiting</h3><p>Tap the heart on anything you like and save it for later.</p><a class="btn" href="products.html">Find your favourites</a></div>'}</div>`;
  if(!list.length)return;
  renderCards(document.getElementById('wish-grid'),list);
  document.querySelectorAll('#wish-grid .product-card').forEach((node,index)=>{
    const product=list[index];
    node.querySelector('.product-info').insertAdjacentHTML('beforeend',`<button class="btn small" data-move="${product.id}" style="margin-top:8px">Move to bag</button>`);
    node.querySelector('.heart').onclick=()=>{toggleWishlist(product.id);renderWishlist()};
  });
  document.querySelectorAll('[data-move]').forEach(button=>button.onclick=()=>{
    addToCart(button.dataset.move);
    Store.setWishlist(Store.wishlist().filter(id=>id!==button.dataset.move));
    updateBadges();renderWishlist();
  });
}
renderWishlist();

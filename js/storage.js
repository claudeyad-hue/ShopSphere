const Store = (() => {
  const remove=(key)=>{try{localStorage.removeItem(`shopsphere_${key}`)}catch(error){console.warn(`Could not clear ${key} storage`,error)}};
  const isValid=(key,value,fallback)=>{
    if(Array.isArray(fallback)){
      if(!Array.isArray(value))return false;
      if(key==='cart')return value.every(row=>row&&typeof row.id==='string'&&Number.isInteger(row.qty)&&row.qty>0);
      if(key==='wishlist')return value.every(id=>typeof id==='string');
      if(key==='orders')return value.every(order=>order&&typeof order.id==='string'&&Number.isFinite(Date.parse(order.date))&&typeof order.status==='string'&&typeof order.total==='number'&&order.customer&&typeof order.customer==='object'&&['name','email','phone','address','city','state','pin'].every(field=>typeof order.customer[field]==='string')&&Array.isArray(order.items)&&order.items.every(item=>item&&typeof item.id==='string'&&typeof item.name==='string'&&Number.isFinite(item.price)&&Number.isInteger(item.qty)&&item.qty>0));
    }
    if(fallback&&typeof fallback==='object'&&!Array.isArray(fallback))return value!==null&&!Array.isArray(value)&&typeof value==='object';
    return true;
  };
  const normalize=(key,value)=>{
    if(key==='cart')return value.flatMap(row=>{
      const product=PRODUCTS.find(item=>item.id===row.id);
      return product&&product.stock>0?[{id:product.id,qty:Math.min(row.qty,product.stock)}]:[];
    });
    if(key==='wishlist')return [...new Set(value.filter(id=>PRODUCTS.some(product=>product.id===id)))];
    if(key==='orders')return value.map(order=>{
      const items=order.items.flatMap(row=>{
        const product=PRODUCTS.find(item=>item.id===row.id);
        return product&&Number.isInteger(row.qty)&&row.qty>0&&row.qty<=product.stock?[{id:product.id,name:product.name,price:product.price,originalPrice:product.originalPrice,image:product.image,qty:row.qty}]:[];
      });
      if(!items.length)return null;
      const subtotal=items.reduce((sum,row)=>sum+row.originalPrice*row.qty,0);
      const savings=items.reduce((sum,row)=>sum+(row.originalPrice-row.price)*row.qty,0);
      const discountedSubtotal=subtotal-savings;
      const shipping=discountedSubtotal>=2000?0:99;
      return {...order,items,subtotal,savings,shipping,total:discountedSubtotal+shipping};
    }).filter(Boolean);
    return value;
  };
  const read=(key,fallback)=>{
    try{
      const value=localStorage.getItem(`shopsphere_${key}`);
      if(value===null)return fallback;
      const parsed=JSON.parse(value);
      if(!isValid(key,parsed,fallback)){remove(key);return fallback}
      return normalize(key,parsed);
    }catch(error){
      console.warn(`Reset invalid ${key} storage`,error);
      remove(key);
      return fallback;
    }
  };
  const write=(key,value)=>{try{localStorage.setItem(`shopsphere_${key}`,JSON.stringify(value));return true}catch(error){console.error('Could not save browser data',error);return false}};
  return {read,write,cart:()=>read('cart',[]),wishlist:()=>read('wishlist',[]),orders:()=>read('orders',[]),profile:()=>read('profile',{}),setCart:value=>write('cart',value),setWishlist:value=>write('wishlist',value),setOrders:value=>write('orders',value),setProfile:value=>write('profile',value)};
})();

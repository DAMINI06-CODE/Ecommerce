(async()=>{
  try {
    const email = 'autocanp_'+Date.now()+'@ex.com';
    let r = await fetch('http://localhost:5000/api/register',{method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({name:'Auto Cancel', email, password:'Abcd1234!'})});
    let d = await r.json(); const token = d.token; console.log('register', r.status);
    r = await fetch('http://localhost:5000/api/orders',{method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body: JSON.stringify({items:[{productId:'p1', title:'P1', price:100, qty:1}], total:100, address:'addr', paymentMethod:'COD'})});
    d = await r.json(); const orderId = d._id; console.log('place', r.status, orderId);
    r = await fetch('http://localhost:5000/api/orders/cancel',{method:'POST', headers:{'Content-Type':'application/json','Authorization':'Bearer '+token}, body: JSON.stringify({id: orderId})});
    d = await r.json(); console.log('cancel', r.status, d.status || d.message);
  } catch(e){ console.error(e); }
})();

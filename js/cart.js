let cart=JSON.parse(localStorage.getItem("cart"))||[];
function addToCart(name,price){cart.push({name,price});localStorage.setItem("cart",JSON.stringify(cart));alert(name+" added to cart!");}
function displayCart(){let c=document.getElementById("cart-items");let t=0;c.innerHTML="";
cart.forEach(i=>{c.innerHTML+=`<p>${i.name} - ₹${i.price}</p>`;t+=i.price;});
document.getElementById("total").innerText="Total: ₹"+t;}
if(window.location.pathname.includes("cart.html"))displayCart();
const API_BASE = window.API_BASE || "http://localhost:5001/api";
const products = [
{name:"Traditional Grace",price:"Rs. 4,500",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85"},
{name:"Party Glamour",price:"Rs. 5,200",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=1000&q=85"},
{name:"Evening Elegance",price:"Rs. 6,000",image:"https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=1000&q=85"},
{name:"Modern Muse",price:"Rs. 4,800",image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=1000&q=85"},
{name:"Everyday Charm",price:"Rs. 3,900",image:"https://images.unsplash.com/photo-1585487000160-6ebcfceb0d03?auto=format&fit=crop&w=1000&q=85"},
{name:"Wedding Edit",price:"Rs. 8,500",image:"https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=1000&q=85"}
];
const search = document.getElementById("searchDress");
if(search) search.addEventListener("input",()=>{let shown=0;
    document.querySelectorAll(".product-card").forEach(card=>{const match=card.dataset.name.includes(search.value.toLowerCase());card.style.display=match?"":"none";if(match)shown++});document.getElementById("emptyState").style.display=shown?"none":"block"});
const params=new URLSearchParams(location.search),idx=Math.max(0,Math.min(products.length-1,Number(params.get("item"))||0)),p=products[idx];
if(document.getElementById("productName"))
    {document.getElementById("productName").textContent=p.name;document.getElementById("productPrice").textContent=p.price;document.getElementById("productImage").src=p.image;document.getElementById("productImage").alt=p.name;document.getElementById("enquireBtn").href="contact.html?subject="+encodeURIComponent("Enquiry: "+p.name)}
const contactForm=document.getElementById("contactForm");
if(contactForm)contactForm.addEventListener("submit",async e=>{e.preventDefault();const status=document.getElementById("contactStatus");status.textContent="Sending…";try{const r=await fetch(`${API_BASE}/contact/send`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:contactName.value,email:contactEmail.value,subject:contactSubject.value,message:contactMessage.value})});const data=await r.json();if(!r.ok)throw Error(data.message||"Unable to send message");status.textContent=data.message;contactForm.reset()}catch(err){status.textContent=err.message+" (Check that the backend is running.)"}});
const subjectInput=document.getElementById("contactSubject");if(subjectInput&&params.get("subject"))subjectInput.value=params.get("subject");
async function submitAuth(mode){const status=document
    .getElementById("authStatus");
    const payload=mode==="login"?{email:loginEmail.value,password:loginPassword.value}:{name:registerName.value,email:registerEmail.value,password:registerPassword.value};status.textContent="Please wait…";try{const r=await fetch(`${API_BASE}/auth/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const data=await r.json();if(!r.ok)throw Error(data.message||"Request failed");if(data.token){localStorage.setItem("sf_token",data.token);localStorage.setItem("sf_user",JSON.stringify(data.user))}status.textContent=data.message;if(mode==="login")setTimeout(()=>location.href="index.html",700);else setTimeout(()=>location.href="login.html",900)}catch(err){status.textContent=err.message+" (Check that the backend is running.)"}}
const lf=document.getElementById("loginForm");if(lf)lf.addEventListener("submit",e=>{e.preventDefault();submitAuth("login")});
const rf=document.getElementById("registerForm");if(rf)rf.addEventListener("submit",e=>{e.preventDefault();submitAuth("register")});

const P=[
["Wireless Headphones","Electronics","🎧",59.99,89.99,4.5,812,"#4e0c5f","For ignoring people in HD"],
["Smart Watch","Electronics","⌚",79.0,129.0,4.2,430,"#3d1a6e","Tells time and your step count. Judgy."],
["Gaming Mouse","Electronics","🖱️",24.5,35,4.6,1290,"#5b1070","Clicks faster than your reflexes"],
["Mechanical Keyboard","Electronics","⌨️",64.9,0,4.7,975,"#4a1560","Loud enough to annoy the whole house"],
["Bluetooth Speaker","Electronics","🔊",39.99,59.99,4.4,654,"#601a7a","Your neighbors will know your taste"],
["Phone Case","Electronics","📱",9.99,14.99,4.1,2210,"#45106a","Protects your phone from your hands"],
["Running Shoes","Fashion","👟",49.95,75,4.3,540,"#6a1b8a","Running not included"],
["Hoodie","Fashion","🧥",34.0,0,4.6,880,"#52136b","Smells like comfort"],
["Sunglasses","Fashion","🕶️",18.75,25,4.0,311,"#5e1a78","Look cool. See less."],
["Backpack","Fashion","🎒",29.99,44.99,4.5,1020,"#4b0f66","Carries your problems too"],
["Baseball Cap","Fashion","🧢",12.5,0,4.2,260,"#6b2290","Hides bad hair days since forever"],
["Coffee Maker","Home","☕",44.0,60,4.4,720,"#561470","Turns beans into personality"],
["Desk Lamp","Home","💡",21.99,0,4.3,390,"#63207f","Brightens your desk and your excuses"],
["Plant Pot Set","Home","🪴",16.5,22,4.5,205,"#4c1366","Plants die in style now"],
["Cozy Blanket","Home","🛏️",27.0,39,4.8,1500,"#5a1a73","Warning: may cause naps"],
["Water Bottle","Home","🥤",11.25,0,4.6,3100,"#481068","Holds water. Revolutionary."],
["Chess Set","Toys & Games","♟️",32.0,45,4.8,640,"#6f1f8f","Lose to your friends in style"],
["Puzzle 1000pc","Toys & Games","🧩",15.99,0,4.3,410,"#531570","999 pieces guaranteed"],
["Game Controller","Toys & Games","🎮",42.5,55,4.5,1180,"#5d1778","Blame it for every loss"],
["Teddy Bear","Toys & Games","🧸",14.0,19,4.7,530,"#681d86","Judges you softly"],
["Notebook Pack","Books & School","📓",7.99,0,4.4,1760,"#4f1268","For notes you'll never read"],
["Fantasy Novel","Books & School","📚",13.49,18,4.6,920,"#5c1676","Dragons. Probably."],
["Pencil Case","Books & School","✏️",6.25,0,4.2,470,"#661c82","Where pencils go to disappear"],
["Scientific Calculator","Books & School","🧮",19.9,28,4.5,610,"#521469","Knows more math than your teacher"],
["Yoga Mat","Sports","🧘",22.0,30,4.4,780,"#5a1572","Mostly used for lying down"],
["Football","Sports","⚽",17.5,0,4.5,640,"#651b80","Kicks included. Skills not included."],
["Dumbbell Pair","Sports","🏋️",36.0,48,4.3,350,"#4d1166","Heavy. That's the whole feature."],
["Bike Helmet","Sports","🚴",31.0,0,4.6,290,"#601878","Protects your smartest organ"],
["Invisible Phone Case","Weird Stuff","🫥",19.99,39.99,4.9,42,"#5b1070","You can't see it. That's the point."],
["USB Cable for Charging USB Cables","Weird Stuff","🔌",7.77,0,3.7,6,"#4a1560","Charges other cables. Only cables."],
["Self-Stirring Mug","Weird Stuff","🫖",24.99,49.99,4.1,88,"#601a7a","For people too tired to stir"],
["Diet Water","Weird Stuff","💧",3.99,9.99,2.4,1337,"#481068","Now with 0% more water"],
["Bag of Fresh Air","Weird Stuff","🎈",12.99,0,5.0,2,"#6a1b8a","Collected from the mountains. Trust us."],
["Left-Handed Mug","Weird Stuff","🍵",14.5,0,4.3,57,"#52136b","Right-handers will struggle"],
["Expired Gift Card","Weird Stuff","🎫",0.99,50.0,1.2,404,"#4b0f66","Worth exactly nothing. Great gift."],
["Cat Translator Collar","Weird Stuff","🐱",89.99,129.0,4.8,9,"#651b80","Every meow means feed me"],
["Emergency Banana","Weird Stuff","🍌",6.66,0,4.4,66,"#5a1a73","Break glass. Eat banana."],
["Motivational Rock","Weird Stuff","🪨",8.88,0,4.7,111,"#561470","Believes in you. Silently."],
["1-Star Hotel Voucher","Weird Stuff","🏨",4.2,99.0,1.0,7,"#63207f","Roaches included at no extra cost"]
].map((a,i)=>({id:i,name:a[0],cat:a[1],emoji:a[2],price:a[3],old:a[4],rate:a[5],n:a[6],bg:a[7],tag:a[8]||""}));
const $=s=>document.querySelector(s);
const money=n=>"$"+n.toFixed(2);
let cat="all",q="",sort="def";
let cart=JSON.parse(localStorage.getItem("azureCart")||"{}");
const cats=["all",...new Set(P.map(p=>p.cat))];
$("#catSelect").innerHTML=cats.map(c=>`<option value="${c}">${c==="all"?"All":c}</option>`).join("");
function drawCats(){$("#cats").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" data-c="${c}">${c==="all"?"All":c}</button>`).join("");$("#catSelect").value=cat}
function stars(r){const f=Math.round(r);return "★".repeat(f)+"☆".repeat(5-f)}
function render(){
  let l=P.filter(p=>(cat==="all"||p.cat===cat)&&(p.name+" "+p.tag).toLowerCase().includes(q.toLowerCase()));
  if(sort==="lo")l.sort((a,b)=>a.price-b.price);
  if(sort==="hi")l.sort((a,b)=>b.price-a.price);
  if(sort==="rate")l.sort((a,b)=>b.rate-a.rate);
  $("#gridTitle").textContent=cat==="all"?"Today's Deals":cat;
  $("#empty").hidden=l.length>0;
  $("#grid").innerHTML=l.map(p=>`<div class="card"><div class="thumb" style="background:linear-gradient(135deg,${p.bg},#2b013b)">${p.old?`<span class="badge">-${Math.round((1-p.price/p.old)*100)}%</span>`:""}${p.emoji}</div><div class="info"><h4>${p.name}</h4><small class="tag">${p.tag}</small><div class="stars">${stars(p.rate)} <small>${p.rate} (${p.n})</small></div><div class="price">${money(p.price)}${p.old?`<s>${money(p.old)}</s>`:""}</div><button data-add="${p.id}">Add to cart</button></div></div>`).join("");
  drawCats();
}
function save(){localStorage.setItem("azureCart",JSON.stringify(cart));drawCart()}
function drawCart(){
  const ids=Object.keys(cart);let tot=0,cnt=0;
  $("#cartItems").innerHTML=ids.length?ids.map(i=>{const p=P[i],n=cart[i];tot+=p.price*n;cnt+=n;return `<div class="line"><div class="em" style="background:${p.bg}">${p.emoji}</div><div class="t">${p.name}<small>${money(p.price)}</small><button class="rm" data-rm="${i}">Remove</button></div><div class="qty"><button data-m="${i}">-</button>${n}<button data-p="${i}">+</button></div></div>`}).join(""):'<p class="empty">Your cart is empty. So is our warehouse.</p>';
  $("#cartTotal").textContent=money(tot);$("#cartCount").textContent=cnt;
}
const open=o=>{$("#drawer").classList.toggle("on",o);$("#overlay").classList.toggle("on",o)};
document.addEventListener("click",e=>{
  const t=e.target,d=t.dataset;
  if(d.c){cat=d.c;render()}
  if(d.add!==undefined){cart[d.add]=(cart[d.add]||0)+1;save();open(true)}
  if(d.p!==undefined){cart[d.p]++;save()}
  if(d.m!==undefined){if(--cart[d.m]<=0)delete cart[d.m];save()}
  if(d.rm!==undefined){delete cart[d.rm];save()}
});
$("#cartBtn").onclick=()=>open(true);
$("#closeCart").onclick=$("#overlay").onclick=()=>open(false);
$("#clearBtn").onclick=()=>{cart={};save()};
$("#catSelect").onchange=e=>{cat=e.target.value;render()};
$("#sortSelect").onchange=e=>{sort=e.target.value;render()};
$("#searchForm").onsubmit=e=>{e.preventDefault();q=$("#searchInput").value;render()};
$("#searchInput").oninput=e=>{q=e.target.value;render()};
$("#checkoutBtn").onclick=()=>{
  if(!Object.keys(cart).length)return;
  $("#modalBox").innerHTML=`<h2>Checkout (not really)</h2><p>Type anything. Nothing here is real, including your total.</p><input placeholder="Fake name"><input placeholder="Fake address"><input placeholder="Fake card number (make it a good one)"><button class="btn-primary full" id="placeBtn">Place fake order</button><button class="btn-secondary full" id="cancelBtn">Cancel</button>`;
  $("#modal").hidden=false;
  $("#cancelBtn").onclick=()=>$("#modal").hidden=true;
  $("#placeBtn").onclick=()=>{
    const no="AZ-"+Math.floor(100000+Math.random()*900000);
    $("#modalBox").innerHTML=`<div class="big">🎉</div><h2>Order "placed"!</h2><p>Order ${no}. Your items will not ship in 6-8 weeks. Thank you for shopping at Azure Mart, where your money stays with you.</p><button class="btn-primary full" id="doneBtn">Back to pretending</button>`;
    cart={};save();open(false);
    $("#doneBtn").onclick=()=>$("#modal").hidden=true;
  };
};
render();drawCart();

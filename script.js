const PREDESIGNS=[
  {name:"SIGNAL WAVE",placement:"DADA / PUNGGUNG"},
  {name:"INNERWAVE VERTICAL",placement:"PUNGGUNG VERTIKAL"},
  {name:"STAR LOGO",placement:"LOGO DADA KECIL"},
  {name:"PURPLE THORN",placement:"GRAFIS DEPAN"},
  {name:"MINIMAL STAR",placement:"BINTANG TENGAH"},
  {name:"CORE LOGO",placement:"WORDMARK DADA"},
  {name:"CHROME WAVE",placement:"GRAFIS GELOMBANG"},
  {name:"ORBIT GLOBE",placement:"GLOBE / ORBIT"},
  {name:"IW MARK",placement:"MONOGRAM DEPAN"},
  {name:"FIRST LIGHT",placement:"BINTANG / WORDMARK"}
];
const productGrid=document.querySelector("#product-grid");
function tilePosition(index){
  const row=Math.floor(index/2),col=index%2;
  return {x:col===0?"0%":"100%",y:["0%","25%","50%","75%","100%"][row]};
}
function makeProductCard(item,index){
  const pos=tilePosition(index);
  const card=document.createElement("button");
  card.type="button";
  card.className="product-card"+(index===0?" is-main":"");
  card.dataset.index=String(index);
  card.setAttribute("aria-pressed",index===0?"true":"false");
  const image=document.createElement("span");
  image.className="product-art";
  image.style.setProperty("--x",pos.x);
  image.style.setProperty("--y",pos.y);
  image.setAttribute("role","img");
  image.setAttribute("aria-label","Predesain "+String(index+1).padStart(2,"0")+" "+item.name);
  const num=document.createElement("span");
  num.className="product-index";
  num.textContent="PREDESAIN "+String(index+1).padStart(2,"0");
  const caption=document.createElement("span");
  caption.className="product-caption";
  const text=document.createElement("span");
  const title=document.createElement("strong");
  title.textContent=item.name;
  const meta=document.createElement("span");
  meta.className="product-meta";
  meta.textContent="STATUS / KONSEP";
  text.append(title,meta);
  const arrow=document.createElement("span");
  arrow.className="product-arrow";
  arrow.textContent="↗";
  caption.append(text,arrow);
  card.append(image,num,caption);
  card.addEventListener("click",()=>selectPredesign(index));
  return card;
}
const dropTile=document.createElement("aside");
dropTile.className="drop-tile";
dropTile.innerHTML='<p class="eyebrow">INNERWAVE / EST. 2026</p><strong>DROP<br>001<span>.</span></strong><p>10 predesain kaos hitam oversized.</p><span>DESIGNER / FARREL LEONARDO</span>';
PREDESIGNS.forEach((item,index)=>{
  productGrid.append(makeProductCard(item,index));
  if(index===2)productGrid.append(dropTile);
});
function selectPredesign(index){
  const item=PREDESIGNS[index];
  const number=String(index+1).padStart(2,"0");
  document.querySelector("#detail-number").textContent=number;
  document.querySelector("#detail-index").textContent="PREDESAIN "+number;
  document.querySelector("#detail-title").textContent=item.name;
  document.querySelector("#detail-design").textContent=item.name;
  document.querySelector("#detail-placement").textContent=item.placement;
  document.querySelectorAll(".product-card").forEach(card=>{
    const active=Number(card.dataset.index)===index;
    card.classList.toggle("is-selected",active);
    card.setAttribute("aria-pressed",active?"true":"false");
  });
}
selectPredesign(0);
document.querySelectorAll(".lookbook-photo").forEach(photo=>{
  const index=Number(photo.dataset.lookbook);
  const pos=tilePosition(index);
  photo.style.backgroundPosition=pos.x+" "+pos.y;
});
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.querySelector("b").textContent=open?"−":"＋";
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.querySelector("b").textContent="＋";
}));

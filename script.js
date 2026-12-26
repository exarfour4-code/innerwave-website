const PREDESIGNS=[
  "SIGNAL WAVE","INNERWAVE VERTICAL","STAR LOGO","PURPLE THORN","MINIMAL STAR",
  "CORE LOGO","CHROME WAVE","ORBIT BACK","IW MARK","FIRST LIGHT"
];
const productGrid=document.querySelector("#product-grid");
function makeProductCard(name,index){
  const number=String(index+1).padStart(2,"0");
  const card=document.createElement("article");
  card.className="product-card"+(index===0?" is-main":"");

  const art=document.createElement("div");
  art.className="product-art";
  art.dataset.filename="images/"+number+".jpg";
  art.setAttribute("role","img");
  art.setAttribute("aria-label","Predesain "+number+" "+name);

  const img=document.createElement("img");
  img.src="images/"+number+".jpg";
  img.alt="Predesain "+number+" — "+name;
  img.loading="lazy";
  img.decoding="async";
  img.addEventListener("load",()=>art.classList.add("has-image"),{once:true});
  img.addEventListener("error",()=>img.remove(),{once:true});
  art.append(img);

  const indexLabel=document.createElement("span");
  indexLabel.className="product-index";
  indexLabel.textContent="PREDESAIN "+number;

  const caption=document.createElement("div");
  caption.className="product-caption";
  const text=document.createElement("div");
  const title=document.createElement("strong");
  title.textContent=number+" "+name;
  const meta=document.createElement("div");
  meta.className="product-meta";
  meta.textContent="STATUS / KONSEP";
  text.append(title,meta);
  const arrow=document.createElement("span");
  arrow.className="product-arrow";
  arrow.setAttribute("aria-hidden","true");
  arrow.textContent="↗";
  caption.append(text,arrow);
  card.append(art,indexLabel,caption);
  return card;
}
const dropTile=document.createElement("aside");
dropTile.className="drop-tile";
dropTile.innerHTML='<p class="eyebrow">INNERWAVE / EST. 2026</p><strong>DROP<br>001<span>.</span></strong><p>10 predesain kaos hitam oversized.</p><span>DESIGNER / FARREL LEONARDO</span>';
PREDESIGNS.forEach((name,index)=>{
  productGrid.append(makeProductCard(name,index));
  if(index===2)productGrid.append(dropTile);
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

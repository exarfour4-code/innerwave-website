document.querySelectorAll(".optional-logo").forEach(img=>{
  const activate=()=>img.closest(".wordmark, .footer-wordmark")?.classList.add("has-logo");
  img.addEventListener("load",activate,{once:true});
  img.addEventListener("error",()=>img.remove(),{once:true});
  if(img.complete&&img.naturalWidth>0)activate();
});
const PRODUCTS=[
  "SIGNAL WAVE","INNERWAVE VERTICAL","STAR LOGO","PURPLE THORN","MINIMAL STAR",
  "CORE LOGO","CHROME WAVE","ORBIT BACK","IW MARK","FIRST LIGHT"
];
const WA_NUMBER="6285196851431";
function setSlot(slot){
  const file=slot.dataset.file;
  if(!file)return;
  const img=new Image();
  img.alt=slot.dataset.alt||file;
  img.loading="lazy";
  img.decoding="async";
  img.src="assets/"+file;
  img.onload=()=>{slot.appendChild(img);slot.classList.add("has-image")};
  img.onerror=()=>{};
}
document.querySelectorAll(".asset-slot").forEach(setSlot);
let selected=0;
function chooseProduct(index,scroll=false){
  selected=index;
  const n=String(index+1).padStart(2,"0");
  const name=PRODUCTS[index];
  document.querySelector("#detail-number").textContent=n;
  document.querySelector("#detail-title").textContent=name;
  document.querySelector("#detail-design").textContent=n+" "+name;
  const message="Halo MYREL STORE, saya ingin bertanya tentang INNERWAVE Drop 001 desain "+n+" "+name+". Mohon info harga dan ketersediaannya.";
  document.querySelector("#order-selected").href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(message);
  document.querySelectorAll(".product-card").forEach(card=>{
    const active=Number(card.dataset.product)===index;
    card.classList.toggle("selected",active);
    card.setAttribute("aria-pressed",active?"true":"false");
  });
  if(scroll)document.querySelector("#detail-produk").scrollIntoView({behavior:"smooth",block:"start"});
}
document.querySelectorAll(".product-card").forEach(card=>{
  card.addEventListener("click",()=>chooseProduct(Number(card.dataset.product),true));
  card.setAttribute("aria-pressed","false");
});
chooseProduct(0);
const menu=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menu.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menu.setAttribute("aria-expanded",String(open));
  menu.querySelector("span").textContent=open?"−":"＋";
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded","false");
  menu.querySelector("span").textContent="＋";
}));

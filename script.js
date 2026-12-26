const PREDESIGNS=[
  "SIGNAL WAVE","VERTICAL","STAR LOGO","PURPLE THORN","MINIMAL STAR",
  "CORE LOGO","CHROME WAVE","ORBIT BACK","IW MARK","FIRST LIGHT"
];
const MOTIFS=[
  {ink:"#D9DCE7",detail:"#8B5CF6",kind:"signal"},
  {ink:"#F4F2EE",detail:"#F4F2EE",kind:"vertical"},
  {ink:"#E84B55",detail:"#E84B55",kind:"star"},
  {ink:"#8B5CF6",detail:"#8B5CF6",kind:"thorn"},
  {ink:"#BFEAFF",detail:"#BFEAFF",kind:"minimal"},
  {ink:"#B9F23B",detail:"#B9F23B",kind:"core"},
  {ink:"#D8DCE5",detail:"#A9AFBE",kind:"wave"},
  {ink:"#F08A32",detail:"#F08A32",kind:"orbit"},
  {ink:"#F06BCB",detail:"#F06BCB",kind:"iw"},
  {ink:"#F5D34D",detail:"#F5D34D",kind:"first"}
];
function star(cx,cy,r,color){
  const pts=[];for(let i=0;i<8;i++){const a=-Math.PI/2+i*Math.PI/4,rr=i%2===0?r:r*.16;pts.push((cx+Math.cos(a)*rr).toFixed(1)+","+(cy+Math.sin(a)*rr).toFixed(1));}
  return '<polygon points="'+pts.join(" ")+'" fill="'+color+'"/>';
}
function motifSvg(index){
  const m=MOTIFS[index],c=m.ink,d=m.detail;
  let print="";
  if(m.kind==="signal") print='<path d="M95 145 Q160 75 225 145 T355 145" fill="none" stroke="'+d+'" stroke-width="2"/>'+star(225,145,27,c)+'<text x="225" y="190" text-anchor="middle" fill="'+c+'" font-size="17" font-weight="700" letter-spacing="-1">INNERWAVE</text><path d="M110 212 Q225 185 340 212" fill="none" stroke="'+c+'" opacity=".8"/>';
  if(m.kind==="vertical") print='<text x="225" y="105" transform="rotate(90 225 105)" fill="'+c+'" font-size="22" font-weight="700" letter-spacing="5">INNERWAVE</text><path d="M225 120 V320" stroke="'+c+'" stroke-width="1.5" opacity=".6"/>';
  if(m.kind==="star") print=star(158,165,15,c)+'<circle cx="158" cy="165" r="24" fill="none" stroke="'+c+'" opacity=".45"/>';
  if(m.kind==="thorn") print='<path d="M115 330 Q170 270 130 220 Q205 255 188 175 Q240 220 250 120 Q280 220 330 170 Q300 260 365 300" fill="none" stroke="'+c+'" stroke-width="7" stroke-linecap="square"/><path d="M130 300 L100 275 M170 250 L135 220 M215 205 L190 170 M270 205 L310 180 M315 270 L355 245" stroke="'+c+'" stroke-width="5"/>';
  if(m.kind==="minimal") print=star(225,94,12,c)+'<path d="M205 80 Q225 66 245 80" fill="none" stroke="'+c+'" stroke-width="2"/>';
  if(m.kind==="core") print='<text x="225" y="220" text-anchor="middle" transform="rotate(-13 225 220)" fill="'+c+'" font-size="78" font-weight="700" letter-spacing="-12">IW</text><path d="M115 250 L330 190" stroke="'+c+'" stroke-width="3"/>';
  if(m.kind==="wave") print='<path d="M75 295 C140 190 185 370 250 265 S350 190 390 250" fill="none" stroke="'+c+'" stroke-width="12"/><path d="M75 320 C140 215 185 395 250 290 S350 215 390 275" fill="none" stroke="#F5F5F5" stroke-width="3"/>';
  if(m.kind==="orbit") print='<ellipse cx="225" cy="195" rx="115" ry="48" transform="rotate(-28 225 195)" fill="none" stroke="'+c+'" stroke-width="2"/><ellipse cx="225" cy="195" rx="115" ry="48" transform="rotate(35 225 195)" fill="none" stroke="'+c+'" stroke-width="1.5"/><circle cx="225" cy="195" r="5" fill="'+c+'"/>';
  if(m.kind==="iw") print='<text x="225" y="190" text-anchor="middle" fill="'+c+'" font-size="43" font-weight="700" letter-spacing="-7">IW</text><path d="M183 205 H267" stroke="'+c+'" stroke-width="2"/>';
  if(m.kind==="first") print='<circle cx="225" cy="125" r="27" fill="none" stroke="'+c+'" stroke-width="5"/><path d="M225 83 V65 M225 185 V167 M183 125 H165 M285 125 H267 M195 95 L182 82 M255 155 L268 168" stroke="'+c+'" stroke-width="4"/><path d="M110 300 L175 235 L215 275 L270 210 L345 300" fill="none" stroke="#F2F0EA" stroke-width="3"/><path d="M95 320 H355" stroke="#F2F0EA" stroke-width="2"/>';
  return '<svg class="shirt-motif" viewBox="0 0 450 420" role="img" aria-label="Motif desain '+PREDESIGNS[index]+'" xmlns="http://www.w3.org/2000/svg"><path d="M155 48 L190 28 H260 L295 48 L375 88 L340 165 L300 145 V385 H150 V145 L110 165 L75 88 Z" fill="#25252B" stroke="#77737E" stroke-width="3" stroke-linejoin="round"/><path d="M190 29 Q225 76 260 29" fill="none" stroke="#8D8994" stroke-width="5"/><path d="M150 145 L150 385 M300 145 V385" stroke="#3B3941" stroke-width="2"/>'+print+'</svg>';
}
const productGrid=document.querySelector("#product-grid");
function makeProductCard(name,index){
  const number=String(index+1).padStart(2,"0");
  const card=document.createElement("article");
  card.className="product-card"+(index===0?" is-main":"");
  const art=document.createElement("div");
  art.className="product-art";
  art.setAttribute("role","group");
  art.setAttribute("aria-label","Predesain "+number+" "+name);
  art.innerHTML=motifSvg(index);
  const img=document.createElement("img");
  img.src="images/"+number+".jpg";
  img.alt="Predesain "+number+" — "+name;
  img.loading="lazy";img.decoding="async";
  img.addEventListener("load",()=>art.classList.add("has-image"),{once:true});
  img.addEventListener("error",()=>img.remove(),{once:true});
  art.append(img);
  const indexLabel=document.createElement("span");
  indexLabel.className="product-index";indexLabel.textContent="PREDESAIN "+number;
  const caption=document.createElement("div");caption.className="product-caption";
  const text=document.createElement("div");
  const title=document.createElement("strong");title.textContent=number+" "+name;
  const meta=document.createElement("div");meta.className="product-meta";meta.textContent="STATUS / KONSEP";
  text.append(title,meta);
  const arrow=document.createElement("span");arrow.className="product-arrow";arrow.setAttribute("aria-hidden","true");arrow.textContent="↗";
  caption.append(text,arrow);card.append(art,indexLabel,caption);
  return card;
}
const dropTile=document.createElement("aside");
dropTile.className="drop-tile";
dropTile.innerHTML='<p class="eyebrow">INNERWAVE / EST. 2026</p><strong>DROP<br>001<span>.</span></strong><p>10 predesain kaos hitam oversized.</p>';
PREDESIGNS.forEach((name,index)=>{productGrid.append(makeProductCard(name,index));if(index===2)productGrid.append(dropTile);});
const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".main-nav");
menuButton.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(open));
  menuButton.querySelector("b").textContent=open?"−":"＋";
});
nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{
  nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");menuButton.querySelector("b").textContent="＋";
}));

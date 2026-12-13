const pages = ["Home","Buy","My Team","Sell","Mine"];
const toast = (message) => { const el=document.getElementById("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(window.toastTimer); window.toastTimer=setTimeout(()=>el.classList.remove("show"),2600); };
function showPage(name){
  let pageId="page-"+name;
  document.querySelectorAll(".page").forEach(p=>p.classList.remove("active"));
  const target=document.getElementById(pageId);
  if(target){target.classList.add("active");}
  else{
    const other=document.getElementById("page-Other");
    other.classList.add("active");
    document.getElementById("otherTitle").textContent=name;
    document.getElementById("otherHeading").textContent=name;
  }
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.page===name));
  window.scrollTo({top:0,behavior:"smooth"});
  if(window.lucide) lucide.createIcons();
}
document.addEventListener("click",e=>{
  const button=e.target.closest("[data-page]");
  if(button){e.preventDefault();showPage(button.dataset.page);}
});
document.querySelectorAll(".dot").forEach((dot,i)=>dot.addEventListener("click",()=>{
  document.querySelectorAll(".dot").forEach(d=>d.classList.remove("active"));dot.classList.add("active");
}));
let bannerIndex=0;
setInterval(()=>{const dots=[...document.querySelectorAll(".dot")];if(!dots.length)return;dots.forEach(d=>d.classList.remove("active"));bannerIndex=(bannerIndex+1)%dots.length;dots[bannerIndex].classList.add("active");},4200);
const modal=document.getElementById("orderModal");
document.querySelectorAll("[data-order]").forEach(btn=>btn.addEventListener("click",()=>{
  document.getElementById("modalAmount").textContent=Number(btn.dataset.order).toLocaleString()+" USDT";
  modal.classList.add("open");
}));
document.getElementById("closeModal").addEventListener("click",()=>modal.classList.remove("open"));
modal.addEventListener("click",e=>{if(e.target===modal)modal.classList.remove("open")});
document.getElementById("confirmBuy").addEventListener("click",()=>{
  modal.classList.remove("open");
  toast("Demo only: connect backend to reserve an order and generate its unique deposit address.");
});
const amount=document.getElementById("sellAmount");
amount.addEventListener("input",()=>{let n=Math.max(0,Number(amount.value)||0);document.getElementById("payoutAmount").textContent=n.toFixed(2)+" USDT";});
document.getElementById("submitSell").addEventListener("click",()=>{
  const n=Number(amount.value),address=document.getElementById("walletAddress").value.trim();
  if(!n||n<10){toast("Enter a sell amount of at least 10 USDT.");return;}
  if(n>980){toast("Amount exceeds demo available balance.");return;}
  if(!address){toast("Enter your receiving wallet address.");return;}
  toast("Demo only: backend validation and admin approval are required.");
});
document.getElementById("copyRef").addEventListener("click",async()=>{
  const val=document.getElementById("refLink").value;
  try{await navigator.clipboard.writeText(val);toast("Referral link copied.");}
  catch{toast("Select and copy the referral link.");}
});
if(window.lucide)lucide.createIcons();

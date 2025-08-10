let bagiteam;
onload();
function onload(){
 let bagiteamstr=localStorage.getItem('bagiteam');
 bagiteam = bagiteamstr ? JSON.parse(bagiteamstr) : [];
  displayiteamonhomepage();
  displaybagicon();
}
function addtobag(iteamid){
bagiteam.push(iteamid);
localStorage.setItem('bagiteam',JSON.stringify(bagiteam));
displaybagicon();
}

function displaybagicon(){
  let bagiteamcount=document.querySelector('.bagiteamcount');
  if (bagiteam.length>0){
  bagiteamcount.innerHTML=bagiteam.length;
  bagiteamcount.style.visibility='visible';
  }
  else{
    bagiteamcount.style.visibility='hidden';
  }
}
function displayiteamonhomepage (){
let iteamconele= document.querySelector('.iteams_container');
if (!iteamconele){
  return
}
let innerHTML='';
iteams.forEach(iteam =>{
  innerHTML+= `<div class="iteam_container">
          <img src="${iteam.image}" alt="iteam Image" class="iteam-image">
          <div class="rating">
            ${iteam.rating.stars} ⭐ | ${iteam.rating.count}
          </div>
          <div class="company-name">${iteam.company}</div>
          <div class="iteam-name">${iteam.item_name}</div>
          <div class="price">
            <span class="current-price">Rs ${iteam.current_price}</span>
            <span class="orignal-price">Rs ${iteam.orignal_price}</span>
            <span class="discount">(%${iteam.discount_percentage} OFF)</span>
          </div>
          <button class="btn-add-bag" onclick="addtobag(${iteam.id})">Add To Bag</button>
        </div>`;
});
iteamconele.innerHTML= innerHTML;
}


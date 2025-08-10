const Conveniencefee = 99;
let bagiteamobj;
onload();
function onload(){
  loadbagiteam();
  displaybagiteam();
  displaybagsummary();
}
function displaybagsummary(){
  let bagsummary=document.querySelector('.bag-summary');
  let totaliteam = bagiteamobj.length;
  let totalmrp = 0;
  let totaldis = 0;
 

  bagiteamobj.forEach(bagiteam=>{
    totalmrp+=bagiteam.original_price;
    totaldis=bagiteam.original_price-bagiteam.current_price;
    
  })
  let finalpay = totalmrp-totaldis+Conveniencefee;
  bagsummary.innerHTML=` <div class="bag-details-container">
            <div class="price-header">PRICE DETAILS (${totaliteam} Items) </div>
            <div class="price-item">
              <span class="price-item-tag">Total MRP</span>
              <span class="price-item-value">₹ ${totalmrp}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Discount on MRP</span>
              <span class="price-item-value priceDetail-base-discount">-₹ ${totaldis}</span>
            </div>
            <div class="price-item">
              <span class="price-item-tag">Convenience Fee</span>
              <span class="price-item-value">₹ 99</span>
            </div>
            <hr>
            <div class="price-footer">
              <span class="price-item-tag">Total Amount</span>
              <span class="price-item-value">₹ ${finalpay}</span>
            </div>
          </div>
          <button class="btn-place-order">
            <div class="css-xjhrni">PLACE ORDER</div>
          </button>
        </div>`
}
function loadbagiteam(){
  console.log(bagiteam);
  bagiteamobj= bagiteam.map(iteamid =>{
    for(let i=0; i<iteams.length;i++){
      if(iteamid==iteams[i].id){
        return iteams[i];
      }
    }
  })
}
console.log(bagiteamobj)
function displaybagiteam(){
  
  let containerele = document.querySelector('.bag-items-container');
  let innerHTML=''
  bagiteamobj.forEach(bagiteam => {
    innerHTML+=generateitemhtml(bagiteam);
  });
  containerele.innerHTML=innerHTML;
}
function removefrombag(itemid){
  bagiteam=bagiteam.filter(bagiteam=> bagiteam!= itemid);
  localStorage.setItem('bagiteam',JSON.stringify(bagiteam));
  displaybagicon();
  onload();
}
function generateitemhtml(item){
return `<div class="bag-item-container">
            <div class="item-left-part">
              <img class="bag-item-img" src="${item.image}">
            </div>
            <div class="item-right-part">
              <div class="company">${item.company}</div>
              <div class="item-name">${item.item_name}</div>
              <div class="price-container">
                <span class="current-price">Rs ${item.current_price}</span>
                <span class="original-price">Rs ${item.original_price}</span>
                <span class="discount-percentage">(${item.discount_percentage}% OFF)</span>
              </div>
              <div class="return-period">
                <span class="return-period-days">${item.return_period} days</span> return available
              </div>
              <div class="delivery-details">
                Delivery by
                <span class="delivery-details-days">${item.delivery_date}</span>
              </div>
            </div>

            <div class="remove-from-cart" onclick="removefrombag(${item.id})">X</div>
          </div>`;
}
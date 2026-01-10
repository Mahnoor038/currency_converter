const baseURL =
  "https://open.er-api.com/v6/latest";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(".rsltBtn");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swapbtn = document.querySelector(".iconBtn");
for(let select of dropdowns){
  for(let currCode in countryList){
    let newOp = document.createElement("option");
    newOp.innerText=currCode;
    newOp.value=currCode;
    if(select.name === "from" && currCode==="USD"){
      newOp.selected = "selected";
    }else
    if(select.name === "to" && currCode==="PKR"){
      newOp.selected = "selected";
    }
    select.append(newOp);
  }
  select.addEventListener("change",(evt) => {
    updateFlag(evt.target);
  });
}
const updateExchangeRate=async()=>{
  let amount=document.querySelector(".amount input");
  let amtVal=amount.value;
  if(amtVal===""||amtVal<1){
    amtVal=1;
    amount.value="1";
  }
  let URL=`${baseURL}/${fromCurr.value}`;
  let response=await fetch(URL);
  let data=await response.json();
 let rate = data.rates[toCurr.value]; 
  let finalAmt=(amtVal*rate).toFixed(2);
  msg.innerText=`${amtVal} ${fromCurr.value} = ${finalAmt} ${toCurr.value}`
}
const updateFlag = (element) => {
  let currCode = element.value;
  let countryCode = countryList[currCode];
  let newsrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  let img = element.parentElement.querySelector("img");
  img.src = newsrc;
}
const swapCurr = () => {
  let temp = fromCurr.value;
 fromCurr.value = toCurr.value;
 toCurr.value = temp;
  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
}
btn.addEventListener("click",(evt)=>{
  evt.preventDefault();
  updateExchangeRate();
});
window.addEventListener("load", () => {
  updateExchangeRate();
});
swapbtn.addEventListener("click", () => {
  swapCurr();
});
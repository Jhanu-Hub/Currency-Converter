const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurrency = document.querySelector(".from select");
const toCurrency = document.querySelector(".to select");
const amountInput = document.querySelector(".amount input");
const msg = document.querySelector(".msg");
/*for(code in countryList)
{ console.log(code,countryList[code]);}*/
for(let select of dropdowns) {
for(let currCode in countryList){
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name === "from" && currCode === "USD"){
    newOption.selected = true;
    }else  if(select.name === "to" && currCode === "INR"){
    newOption.selected = true;
    }
    select.appendChild(newOption);
}
select.addEventListener("change",(evt) =>{
    updateFlag(evt.target);
});
}

async function getRates() {
//const amount = document.querySelector(".amount input").value;
const amtVal = parseFloat(amountInput.value);
const fromCurr = fromCurrency.value.toLowerCase();
const toCurr = toCurrency.value.toLowerCase();
if (isNaN(amtVal) || amtVal <= 0) {
alert("Please enter a valid amount");
return;
}
if(!fromCurr || !toCurr){
    alert("Please select both currencies");
    return;
}
const BASE_URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromCurr}.json`;

try {
const res = await fetch(BASE_URL);
const data = await res.json();

const rate = data[fromCurr][toCurr];
if (!rate) {
            msg.innerText = "Invalid currency selection.";
            return;
        }

    
          const finalAmount = (amtVal * rate).toFixed(2);

msg.innerText = `${amtVal} ${fromCurr.toUpperCase()} = ${finalAmount} ${toCurr.toUpperCase()}`;
} catch (error) {
console.error("Error fetching conversion:", error.message);
msg.innerText = "Error fetching conversion.";
        }
    }
const updateFlag =(element) =>{
   // console.log(element);
let currCode = element.value;
   //console.log(currCode);
let countryCode = countryList[currCode];
let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
let img = element.parentElement.querySelector("img");
img.src = newSrc;
};
btn.addEventListener("click",  (evt) => {
    evt.preventDefault();
    getRates();
});
window.addEventListener("load",() => {
        updateFlag(fromCurrency);
        updateFlag(toCurrency);
        getRates();
});
/* async function getRates(fromCurr,toCurr)
{
let amount = document.querySelector(".amount input");
let amtVal = amount.value;
let BASE_URL = `https://api.frankfurter.app/latest?amount=${amtVal}&from=${fromCurr}&to=${toCurr}`;
    fetch(BASE_URL)
    .then((data)=> data.json())
    .then(async (val)=>{
    console.log(val);
    const rate = rates[toCurr];
    console.log(rate.value);
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr} = ${finalAmount} ${toCurr}`;
});
const result = await fetch(`https://api.frankfurter.app/latest?amount=${amtVal}&from=${fromCurr}&to=${toCurr}`);
const data = await result.json();
const rate = data.rates[toCurr];
console.log(rate);
    if(amtVal === "" || amtVal < 1){
        amtVal = 1;
        amount.value = "1";
    }
    };*/

/*const updateExchangeRate = async() =>{
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    //console.log(amtVal);
if(amtVal === "" || amtVal < 1){
    amtVal = 1;
    amount.value = "1";
}
}*/

/*async function convertCurrency(amount,fromCurr ,toCurr ) {
        //const endpoint = `https://api.frankfurter.app/latest?amount=${amount}&from=${fromCurr}&to=${toCurr}`;
        const endpoint = `https://api.frankfurter.app/latest?amount=100&from=USD&to=EUR`;
      
        try {
          const response = await fetch(endpoint);
          const data = await response.json();
      
          if (data.rates && data.rates[toCurr]) {
            console.log(`${amount} ${fromCurr} = ${data.rates[toCurr]} ${toCurr}`);
            return data.rates[toCurr];
          } else {
            throw new Error('Invalid conversion data');
          }
      
        } catch (error) {
          console.error('Error during conversion:', error);
        }
      }
      
//console.log(fromCurr.value, toCurr.value);
/*const URL =`${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
let response = await fetch(URL);
//console.log(response);
let data = await response.json();
let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
//console.log(rate);

let finalAmount = amtVal * rate;
msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};*/
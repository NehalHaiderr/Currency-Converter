let baseUrl = "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies";

let amt = document.querySelector("#amount-input");
let dropdownList = document.querySelectorAll(".currency-selector");
let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");
let btn = document.querySelector("#convert-btn");
let msg = document.querySelector(".msg");

const updateFlag = (e) => {
    let selectedCurrency = e.value;
    let countryCode = countryList[selectedCurrency];
    let img = e.parentElement.querySelector("img");
    let newSrc = `https://flagsapi.com/${countryCode}/shiny/64.png`
    img.src = newSrc;
}

dropdownList.forEach((dropdown) => {
    for (let currCode in countryList) {
        let newOption = document.createElement("option");
        newOption.innerText = currCode;
        newOption.value = currCode;
        dropdown.appendChild(newOption);
    }
    dropdown.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    })
})

btn.addEventListener("click", async (ele) => {
    ele.preventDefault();
    let amtVal = amt.value;
    let from = fromCurr.value.toLowerCase();
    let to = toCurr.value.toLowerCase();

    let url = `${baseUrl}/${from}.json`;

    let response = await fetch(url);
    let data = await response.json();
    let exchangeRate = data[from][to];
    let exchangeAmt = (amtVal * exchangeRate).toFixed(2);

    msg.innerText = `${amtVal} ${fromCurr.value} = ${exchangeAmt} ${toCurr.value}`
})
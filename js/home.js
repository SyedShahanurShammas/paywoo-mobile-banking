// add Button
document.getElementById("add_money_btn").addEventListener("click", (event) => {
  event.preventDefault();
  const BankAccountNumber = takeAndConvert("input_BankId");
  const amount = takeAndConvert("input_amount_to_add");
  const pinNumber = takeAndConvert("input_pin_AddAmount");
  const pin = 123;
  const num = 8801866585980;
  const existingAmount = takeTextAndConvert("existing_amount");
  if (BankAccountNumber !== num) {
    alert("Please enter valid number");
    return;
  }
  if (pinNumber !== pin || typeof pinNumber === "string") {
    alert("please write a number");
    return;
  }

  //   add amount
  const addAmount = existingAmount + amount;
  //   set the value using another function
  setTheValue("existing_amount", addAmount);
});

// const cardsContainer = document.getElementsByClassName("card");
// for (let card of cardsContainer) {
//   card.addEventListener("click", () => {
//     handleToggle(card);
//   });
// }

// cashout button

// toggle feature
document.getElementById("addMoney").addEventListener("click", () => {
  handleToggle("addMoney_form");
});

document.getElementById("cashOut").addEventListener("click", () => {
  handleToggle("cashOut_form");
});
document.getElementById("transferMoney").addEventListener("click", () => {
  handleToggle("transferMoney_form");
});

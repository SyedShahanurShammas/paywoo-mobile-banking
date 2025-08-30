const transaction1 = [];
console.log(transaction1);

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
  const data1 = {
    name: "Add Money",

    time: new Date().toLocaleTimeString(),
  };
  transaction1.push(data1);
});

// cashout button
document
  .getElementById("cashOut-btn")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const BankAccountNumber = takeAndConvert("cashOut_agentNumber");
    const amount = takeAndConvert("cashOut_Amount");
    const pinNumber = takeAndConvert("input_pin_AddAmount");
    const pin1 = 1234;
    const num = 8801866585980;
    const existingAmount = takeTextAndConvert("existing_amount");
    if (BankAccountNumber !== num) {
      alert("Please enter valid number");
      return;
    }
    // if (pinNumber !== pin1 || typeof pinNumber === "string") {
    //   alert("please write a number");
    //   return;
    // }

    //   cashOut
    const addAmount = existingAmount - amount;
    //   set the value using another function
    setTheValue("existing_amount", addAmount);
    const data1 = {
      name: "CashOut",

      time: new Date().toLocaleTimeString(),
    };
    transaction1.push(data1);
  });
// toggle feature
document.getElementById("addMoney").addEventListener("click", () => {
  handleToggle("addMoney_form", "addMoney");
});

document.getElementById("cashOut").addEventListener("click", () => {
  handleToggle("cashOut_form", "cashOut");
});
document.getElementById("transferMoney").addEventListener("click", () => {
  handleToggle("transferMoney_form", "transferMoney");
});
document.getElementById("getBonus").addEventListener("click", () => {
  handleToggle("getBonus_form", "getBonus");
});
document.getElementById("payBill").addEventListener("click", () => {
  handleToggle("payBill_form", "payBill");
});
// history
document.getElementById("transactionid").addEventListener("click", () => {
  handleToggle("transaction-history", "transactionid");
  const container = document.getElementById("trans-history");
  container.innerText = "";
  for (const d of transaction1) {
    const div = document.createElement("div");
    div.innerHTML = `
    <div
            class="flex history-section mb-2 rounded-md p-3 justify-between items-center bg-[#ffff]"
           >
            <div class="flex items-center gap-2">
              <div class="p-3 border border-gray-500 rounded-full">
                <img src="./assets/wallet1.png" alt="" />
              </div>
              <div>
                <h1>${d.name}</h1>
                <p>${d.time}</p>
              </div>
            </div>
            <h1><i class="fa-solid rotate-90 fa-ellipsis"></i></h1>
          </div>
  
  `;
    container.appendChild(div);
  }
});

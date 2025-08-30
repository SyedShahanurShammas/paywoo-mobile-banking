function takeAndConvert(id) {
  const num = document.getElementById(id).value;
  const convertedNum = parseInt(num);
  return convertedNum;
}
// find the text via Id and convert it to int and return;
function takeTextAndConvert(id) {
  const text = document.getElementById(id).innerText;
  const newText = parseInt(text);
  return newText;
}
//find the Id and set the value
function setTheValue(id, value) {
  document.getElementById(id).innerText = value;
}

// toggle
function handleToggle(id, id2 = "") {
  // forms section
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
    form.classList.remove("border-[#0808081a]");
  }
  document.getElementById(id).style.display = "block";

  // bg color and border toggling of cards
  const cardsContainer = document.getElementsByClassName("card");
  for (let card of cardsContainer) {
    card.classList.remove("border-[#0874F2]", "bg-[#0874F20D]");
    card.classList.add("border-[#0808081a]");
  }
  document.getElementById(id2).classList.remove("border-[#0808081a]");
  document
    .getElementById(id2)
    .classList.add("border-[#0874F2]", "bg-[#0874F20D]", "border-2");
}

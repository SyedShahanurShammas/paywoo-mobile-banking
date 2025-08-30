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
function handleToggle(id) {
  const forms = document.getElementsByClassName("form");
  for (const form of forms) {
    form.style.display = "none";
  }
  document.getElementById(id).style.display = "block";
}

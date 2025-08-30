document.getElementById("login_btn").addEventListener("click", (event) => {
  event.preventDefault();
  const phone = takeAndConvert("input_mbl_number");
  const pin = takeAndConvert("input_pin_number");
  if (phone === 4444 && pin === 2222) {
    window.location.href = "home.html";
  } else {
    alert("Please Enter valid number or pin");
  }
});

let EmailNew = document.getElementById("Email");
let passwordNew = document.getElementById("password");
let usernameErrormassage = document.getElementById("usernameError");
let submitNew = document.getElementById("submit");
const form = document.getElementById("form");
const usernameError22= document.getElementById("usernameError2");

// regex: حروف عربية/انجليزية + مسافات
const usernameRegex = /^[A-Za-z\u0600-\u06FF ]+$/;

form.addEventListener("submit", function(e) {
  const value = EmailNew.value.trim();

  if (value === "" || !/\d/.test(value) || !value.includes("@gmail.com")) {
    EmailNew.classList.add("invalid", "shake");
    usernameErrormassage.style.display = "block";
    e.preventDefault();
    setTimeout(() => EmailNew.classList.remove("shake"), 300);
  } else {
    EmailNew.classList.remove("invalid");
    usernameErrormassage.style.display = "none";
  }
});

form.addEventListener("submit" , function(e){
    const value= passwordNew.value.trim();
  if (value === "" || /[A-Za-z]/.test(value)){
    passwordNew.classList.add("invalid" , "shake");
         usernameError22.style.display = "block";
    e.preventDefault();
     setTimeout(() => passwordNew.classList.remove("shake"), 300);
   
    }
    else{
        passwordNew.classList.remove("invalid");
        usernameErrormassage.style.display="none";
    }
})
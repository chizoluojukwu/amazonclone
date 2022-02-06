const email = document.getElementById("email");
const password = document.getElementById("password");
const submitBtn = document.querySelector(".form__button");
import { storeUserInfo } from "./db.js"

// let userInfo = {
//     email: email.value,
//     password: password.value
// };

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let userInfo = {
        email: email.value,
        password: password.value
    };    
    console.log(userInfo)
    storeUserInfo(userInfo)
})

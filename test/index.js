const email = document.getElementById("email");
const password = document.getElementById("password");
const submitBtn = document.querySelector(".form__button");
const removeBtn = document.querySelector(".removeAccount")
import { storeUserInfo, randomId } from "./db.js"

// let userInfo = {
//     email: email.value,
//     password: password.value
// };

submitBtn.addEventListener("click", (e) => {
    e.preventDefault();
    let userInfo = {
        email: email.value,
        password: password.value,
        userInfo: randomId()
    };    
    console.log(userInfo)
    storeUserInfo(userInfo)
})

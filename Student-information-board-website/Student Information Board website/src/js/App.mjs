import { Login } from "../class/Login.mjs";
import { Users } from "../class/Users.mjs";
// the Login button
const loginBtn = document.querySelector('.btn');
// the register button
const registerBtn = document.querySelector('#btn')

// the click event for the button
loginBtn.addEventListener('click', () => {
    const loginId = document.querySelector('#loginId').value;
    const loginPass = document.querySelector('#loginPass').value;

    // Create Login instance with actual values
    const userLogin = new Login(loginId, loginPass);

    console.log(userLogin, userLogin.getStudentId());
    // check if the user name and password is correct
    userLogin.verifyLogins();
    
});

registerBtn.addEventListener('click', () => {
    // a variable to store the value for user input
    const regId = document.querySelector('#regId').value;
    const regName = document.querySelector('#regName').value;
    const regEmail = document.querySelector('#regEmail').value;
    const regPass = document.querySelector('#regPass').value;

    // register instanses
    const Register = new Users(regId, regName, regEmail, regPass);

    // display output
    console.log(Register);

});


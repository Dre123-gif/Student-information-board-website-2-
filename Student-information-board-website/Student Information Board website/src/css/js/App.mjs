import { Users } from "../../class/Users.mjs";
import { Login } from "../../class/Login.mjs";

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
    // validate user credincal
    
});

    // register instanses

 const Register = new Users();
registerBtn.addEventListener('click', () => {
    // a variable to store the value for user input
    const regId = document.querySelector('#regId').value;
    const regName = document.querySelector('#regName').value;
    const regEmail = document.querySelector('#regEmail').value;
    const regPass = document.querySelector('#regPass').value;


     
    Register.setUserID(regId);
    Register.setFullName(regName);
    Register.setEmail(regEmail);

    // check if the Dom element Excite
     if(regPass){
        // if the password is strong set password
         Register.setPassword(regPass);
        if (Register.setPassword(regPass) === 'strong') {
            const messageElement = document.querySelector('.message');
            if (messageElement) {
                messageElement.innerHTML = 'Great! Your password is strong and secure';
                messageElement.classList.remove('Weak')
                messageElement.classList.add('Strong');
             }
        }else if(Register.setPassword(regPass) === 'weak'){
            const messageElement = document.querySelector('.message');
            // check if the Dom element exsite
            if (messageElement) {
                messageElement.innerHTML = 'Your password is too weak. Please use at least 8 character, including uppercase,letters, numbers, and special symbols.';
                messageElement.classList.add('Weak');
                messageElement.classList.remove('Strong');
                
            }
        }
     }else{
        // check if the Dom element exsite
        if (messageElement) {
                messageElement.innerHTML = ''
                messageElement.classList.remove('Weak','Strong');
            }
     }
    // display output
    console.log(Register);

});


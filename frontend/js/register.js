// ===============================
// Show / Hide Password
// ===============================

const password = document.getElementById("password");
const eye = document.getElementById("togglePassword");

eye.addEventListener("click", () => {

    if(password.type === "password"){

        password.type = "text";
        eye.classList.remove("fa-eye");
        eye.classList.add("fa-eye-slash");

    }else{

        password.type = "password";
        eye.classList.remove("fa-eye-slash");
        eye.classList.add("fa-eye");

    }

});

// ===============================
// Register Student
// ===============================

document.getElementById("registerForm").addEventListener("submit",function(e){

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let collegeId = document.getElementById("collegeId").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    let message = document.getElementById("message");

    message.style.color = "red";

    // Empty Validation

    if(name==="" || collegeId==="" || email==="" || password===""){

        message.innerHTML="Please fill all fields.";
        return;

    }

    // Password Match

    if(password !== confirmPassword){

        message.innerHTML="Passwords do not match.";
        return;

    }

    // Get Users

    let users = JSON.parse(localStorage.getItem("users")) || [];

    // Check Existing Email

    let existingUser = users.find(user => user.email === email);

    if(existingUser){

        message.innerHTML="Email already registered.";
        return;

    }

    // Save Student

    let student = {

        id: Date.now(),

        name:name,

        collegeId:collegeId,

        email:email,

        password:password,

        role:"student"

    };

    users.push(student);

    localStorage.setItem("users",JSON.stringify(users));

    message.style.color="green";

    message.innerHTML="Registration Successful! Redirecting...";

    document.getElementById("registerForm").reset();

    setTimeout(function(){

        window.location.href="login.html";

    },1500);

});
// 1. EMAIL VALIDATION PATTERN

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// 2. MOBILE VALIDATION PATTERN

const mobilePattern = /^[0-9]{10}$/;



// 3. PASSWORD VALIDATION PATTERN

const passwordPattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;


// 4. ERROR MESSAGE FUNCTION


function showError(inputId, errorId, message) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    if (error) {
        error.textContent = message;
    }

    if (input) {
        input.classList.toggle("invalid", Boolean(message));
    }
}



// 5. CLEAR SUCCESS MESSAGE


function hideSuccess(id) {

    const success = document.getElementById(id);

    if (success) {
        success.style.display = "none";
        success.textContent = "";
    }
}



// 6. SHOW / HIDE PASSWORD


document.querySelectorAll(".toggle-password").forEach(button => {

    button.addEventListener("click", function () {

        const targetId = this.dataset.target;
        const passwordInput = document.getElementById(targetId);

        if (passwordInput.type === "password") {

            passwordInput.type = "text";
            this.textContent = "Hide";

        } else {

            passwordInput.type = "password";
            this.textContent = "Show";

        }

    });

});



// 7. LOGIN FORM VALIDATION


const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        hideSuccess("loginSuccess");

        let isValid = true;

        const email = document.getElementById("loginEmail").value.trim();

        const password = document.getElementById("loginPassword").value;

        // Email validation

        if (email === "") {

            showError(
                "loginEmail",
                "loginEmailError",
                "Email address is required."
            );

            isValid = false;

        } else if (!emailPattern.test(email)) {

            showError(
                "loginEmail",
                "loginEmailError",
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            showError("loginEmail", "loginEmailError", "");

        }


        // Password validation

        if (password.trim() === "") {

            showError(
                "loginPassword",
                "loginPasswordError",
                "Password is required."
            );

            isValid = false;

        } else {

            showError("loginPassword", "loginPasswordError", "");

        }


        // Success message

        if (isValid) {

            const success = document.getElementById("loginSuccess");

            success.textContent =
                "Login form validated successfully! Frontend demo only.";

            success.style.display = "block";

            loginForm.reset();

        }

    });

}



// 8. REGISTRATION FORM VALIDATION


const registerForm = document.getElementById("registerForm");

if (registerForm) {

    registerForm.addEventListener("submit", function(event) {

        event.preventDefault();

        hideSuccess("registerSuccess");

        let isValid = true;


        // Get input values

        const fullName =
            document.getElementById("fullName").value.trim();

        const email =
            document.getElementById("registerEmail").value.trim();

        const mobile =
            document.getElementById("mobile").value.trim();

        const password =
            document.getElementById("registerPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        const terms =
            document.getElementById("terms").checked;


        
        // FULL NAME VALIDATION
        

        if (fullName === "") {

            showError(
                "fullName",
                "nameError",
                "Full name is required."
            );

            isValid = false;

        } else if (fullName.length < 3) {

            showError(
                "fullName",
                "nameError",
                "Name must contain at least 3 characters."
            );

            isValid = false;

        } else {

            showError("fullName", "nameError", "");

        }


        
        // EMAIL VALIDATION
        

        if (email === "") {

            showError(
                "registerEmail",
                "emailError",
                "Email address is required."
            );

            isValid = false;

        } else if (!emailPattern.test(email)) {

            showError(
                "registerEmail",
                "emailError",
                "Please enter a valid email address."
            );

            isValid = false;

        } else {

            showError("registerEmail", "emailError", "");

        }


        
        // MOBILE VALIDATION
        

        if (mobile === "") {

            showError(
                "mobile",
                "mobileError",
                "Mobile number is required."
            );

            isValid = false;

        } else if (!mobilePattern.test(mobile)) {

            showError(
                "mobile",
                "mobileError",
                "Mobile number must contain exactly 10 digits."
            );

            isValid = false;

        } else {

            showError("mobile", "mobileError", "");

        }


        
        // PASSWORD VALIDATION
        

        if (password === "") {

            showError(
                "registerPassword",
                "registerPasswordError",
                "Password is required."
            );

            isValid = false;

        } else if (!passwordPattern.test(password)) {

            showError(
                "registerPassword",
                "registerPasswordError",
                "Use at least 8 characters with uppercase, lowercase, number and special character."
            );

            isValid = false;

        } else {

            showError(
                "registerPassword",
                "registerPasswordError",
                ""
            );

        }


        
        // CONFIRM PASSWORD VALIDATION
        

        if (confirmPassword === "") {

            showError(
                "confirmPassword",
                "confirmPasswordError",
                "Please confirm your password."
            );

            isValid = false;

        } else if (password !== confirmPassword) {

            showError(
                "confirmPassword",
                "confirmPasswordError",
                "Passwords do not match."
            );

            isValid = false;

        } else {

            showError(
                "confirmPassword",
                "confirmPasswordError",
                ""
            );

        }


        
        // TERMS AND CONDITIONS VALIDATION
        

        if (!terms) {

            document.getElementById("termsError").textContent =
                "Please accept the Terms and Conditions.";

            isValid = false;

        } else {

            document.getElementById("termsError").textContent = "";

        }


        
        // REGISTRATION SUCCESS
        

        if (isValid) {

            const success =
                document.getElementById("registerSuccess");

            success.textContent =
                "Congratulations! Registration form validated successfully.";

            success.style.display = "block";

            registerForm.reset();

        }

    });

}



// 9. FORGOT PASSWORD


const forgotPassword =
    document.getElementById("forgotPassword");

if (forgotPassword) {

    forgotPassword.addEventListener("click", function(event) {

        event.preventDefault();

        alert(
            "Password reset functionality is not available in this frontend demo."
        );

    });

}



// 10. TERMS AND CONDITIONS LINK


const termsLink = document.getElementById("termsLink");

if (termsLink) {

    termsLink.addEventListener("click", function(event) {

        event.preventDefault();

        alert(
            "Please read and accept the Terms and Conditions to register."
        );

    });

}
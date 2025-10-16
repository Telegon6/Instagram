const baseUrl = "https://dummyjson.com";
const emailEl = document.getElementById("email");
const signupFormEl = document.getElementById("signup-form");
const firstNameEl = document.getElementById("firstName");
const lastNameEl = document.getElementById("lastName");
const passwordEl = document.getElementById("password");
const test = document.getElementById("test");
const errorMessage = document.getElementById("error-message");
const signupBtnEl = document.getElementById("signup-btn");

const users = JSON.parse(localStorage.getItem("users")) || [];
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.3.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyBSNMxgbgGi8mAHdbB5aIBYR50EBGHn4CI",
    authDomain: "instagram-9785a.firebaseapp.com",
    projectId: "instagram-9785a",
    storageBucket: "instagram-9785a.firebasestorage.app",
    messagingSenderId: "910144730434",
    appId: "1:910144730434:web:cfe07d40d9d3543363c4db"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

class User {
    constructor(email, firstName, lastName, password) {
        this.email = email,
            this.firstName = firstName,
            this.password = password,
            this.lastName = lastName
    }

    // SIGNUP
    async signup() {
        // check if email already exists
        const users = JSON.parse(localStorage.getItem("users")) || [];
        console.log(users);

        const userExist = users.find((ele) => ele.email == this.email);
        if (userExist) {
            errorMessage.textContent = "Email already exists";
            return;
        }
        const user = {
            firstName: this.firstName,
            lastName: this.lastName,
            email: this.email,
            password: this.password
        }

        signupBtnEl.textContent = "Processing...";
        signupBtnEl.disabled = true;

        try {
            const res = await createUserWithEmailAndPassword(auth, this.email, this.password);
            console.log(res)
            if (res) {
                users.push(user);
                localStorage.setItem("users", JSON.stringify(users));
                alert("Welcome to Instagram. Redirecting...");
                window.location.href = "./pages/login.html";
            }
        } catch (error) {
            console.log(error);
            errorMessage.textContent = error.message;
        } finally {
            signupBtnEl.textContent = "Sign Up";
            signupBtnEl.disabled = false;
        }
    }
}

const handleSignup = () => {
    errorMessage.textContent = "";
    if (!emailEl.value) {
        errorMessage.textContent = "Email is required";
        return;
    }
    if (!firstNameEl.value) {
        errorMessage.textContent = "First name is required";
        return;
    }
    if (!lastNameEl.value) {
        errorMessage.textContent = "Last name is required";
        return;
    }
    if (!passwordEl.value) {
        errorMessage.textContent = "Password is required";
        return;
    }
    new User(emailEl.value, firstNameEl.value, lastNameEl.value, passwordEl.value).signup();
}

signupFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    handleSignup();
})
const username = document.getElementById("username");
const pword = document.getElementById("pword");
const button = document.getElementById("btn");
const errorMessage = document.getElementById("error-message");

const getUser = JSON.parse(localStorage.getItem("users"));
    console.log(getUser);

const login = () => {
    const userExist = getUser.find((ele) => ele.email == username.value && ele.password == pword.value);
    console.log(userExist);
    if (userExist) {
        localStorage.setItem("singleUser", JSON.stringify(userExist));
        window.location.href = "../pages/feed.html"
    } else {
        errorMessage.innerHTML = `Incorrect email or password <a href='../signup.html' class='text-blue-600'>Sign up</a>`
    }  
}
button.addEventListener('click', login);
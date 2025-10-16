const display = document.getElementById("display");
const getUser = JSON.parse(localStorage.getItem("singleUser"));

const dashboard = () => {
    
    display.innerHTML = `
        <p>My First Name is (${getUser.firstName})</p>
        <p>My Last Name is (${getUser.lastName})</p>
    `;
    // console.log(data);    
}

dashboard();
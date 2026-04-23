document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    if(username === "" || password === "") {
        error.textContent = "All fields required!";
    } else if(username === "admin" && password === "1234") {
        alert("Login Successful!");
    } else {
        error.textContent = "Invalid credentials!";
    }
});
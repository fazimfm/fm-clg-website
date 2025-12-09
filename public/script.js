function validateContactForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if(name === "") {
        alert("Please enter your name.");
        return false;
    }

    if(email === "" || !email.includes("@")) {
        alert("Please enter a valid email.");
        return false;
    }

    if(message === "") {
        alert("Please enter a message.");
        return false;
    }

    alert("Message sent successfully!");
    return true;
}

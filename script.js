function showMessage() {
    alert("Welcome to ApexPlanet Task 2!");
}

// Contact Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    let name =
    document.getElementById("name").value;

    let email =
    document.getElementById("email").value;

    let message =
    document.getElementById("message").value;

    let formMessage =
    document.getElementById("formMessage");

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name === ""){
        formMessage.innerHTML =
        "Please enter your name";
        formMessage.style.color="red";
        return;
    }

    if(!emailPattern.test(email)){
        formMessage.innerHTML =
        "Enter valid email";
        formMessage.style.color="red";
        return;
    }

    if(message === ""){
        formMessage.innerHTML =
        "Message cannot be empty";
        formMessage.style.color="red";
        return;
    }

    formMessage.innerHTML =
    "Form Submitted Successfully";

    formMessage.style.color =
    "green";

});

// To Do List

function addTask(){

    let taskInput =
    document.getElementById("taskInput");

    let taskText =
    taskInput.value.trim();

    if(taskText === ""){
        alert("Enter a task");
        return;
    }

    let li =
    document.createElement("li");

    li.innerHTML =
    `${taskText}
    <button onclick="this.parentElement.remove()">
    Delete
    </button>`;

    document
    .getElementById("taskList")
    .appendChild(li);

    taskInput.value = "";
}
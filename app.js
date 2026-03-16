const joinForm = document.getElementById("joinForm");

if(joinForm){

joinForm.addEventListener("submit",function(e){

e.preventDefault();

const name = document.getElementById("name").value;
const email = document.getElementById("email").value;
const course = document.getElementById("course").value;

const student = {name,email,course};

localStorage.setItem("student",JSON.stringify(student));

window.location.href = "room.html";

});

}


// Profile Page

const profileInfo = document.getElementById("profileInfo");

if(profileInfo){

const student = JSON.parse(localStorage.getItem("student"));

profileInfo.innerHTML = `
<p>Name: ${student.name}</p>
<p>Email: ${student.email}</p>
<p>Course: ${student.course}</p>
`;

}
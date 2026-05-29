function saveComplaint(event){

event.preventDefault();

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

complaints.push({
name:document.getElementById("name").value,
area:document.getElementById("area").value,
type:document.getElementById("type").value,
desc:document.getElementById("desc").value,
status:"Pending",
worker:"Not Assigned"
});

localStorage.setItem("complaints", JSON.stringify(complaints));

alert("Complaint Submitted!");

window.location.href = "admin.html";

}



function savePickup(event){

event.preventDefault();

let pickups = JSON.parse(localStorage.getItem("pickups")) || [];

pickups.push({
name:document.getElementById("pname").value,
address:document.getElementById("address").value,
type:document.getElementById("ptype").value,
date:document.getElementById("date").value,
status:"Pending"
});

localStorage.setItem("pickups", JSON.stringify(pickups));

alert("Pickup Request Submitted!");

window.location.href = "admin.html";

}



/* RESOLVE COMPLAINT */

function resolveComplaint(index){

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

complaints[index].worker= workerName;

localStorage.setItem("complaints", JSON.stringify(complaints));

loadDashboard();

}



/* DELETE COMPLAINT */

function deleteComplaint(index){

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

complaints.splice(index,1);

localStorage.setItem("complaints", JSON.stringify(complaints));

loadDashboard();

}



/* ASSIGN WORKER */

function assignWorker(index, workerName){

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

complaints[index].worker = workerName;

localStorage.setItem("complaints", JSON.stringify(complaints));

loadDashboard();

}



/* LOAD DASHBOARD */

function loadDashboard(){

let complaints = JSON.parse(localStorage.getItem("complaints")) || [];

let pickups = JSON.parse(localStorage.getItem("pickups")) || [];

let workers = JSON.parse(localStorage.getItem("workers")) || [];


/* STATS */

document.getElementById("stats").innerHTML =

"<h3>Total Complaints: " + complaints.length +

" | Pickup Requests: " + pickups.length +

"</h3>";



let output = "";


/* COMPLAINTS */

complaints.forEach((c,i)=>{

let workerOptions = '<option value="">Assign Worker</option>';

workers.forEach((w)=>{

workerOptions += `

<option value="${w.name}"

${c.worker === w.name ? "selected" : ""}>

${w.name}

</option>

`;

});


output += `

<div class="card">

<h3>Complaint - ${c.name}</h3>

<p><b>Area:</b> ${c.area}</p>

<p><b>Type:</b> ${c.type}</p>

<p><b>Description:</b> ${c.desc}</p>

<p><b>Status:</b> ${c.status}</p>

<p><b>Worker:</b> ${c.worker}</p>

<select onchange="assignWorker(${i}, this.value)">

${workerOptions}

</select>

<br><br>

<button onclick="resolveComplaint(${i})">

Resolve

</button>

<button onclick="deleteComplaint(${i})">

Delete

</button>

</div>

`;

});



/* PICKUPS */

pickups.forEach((p)=>{

output += `

<div class="card">

<h3>Pickup - ${p.name}</h3>

<p><b>Address:</b> ${p.address}</p>

<p><b>Type:</b> ${p.type}</p>

<p><b>Date:</b> ${p.date}</p>

<p><b>Status:</b> ${p.status}</p>

</div>

`;

});


document.getElementById("records").innerHTML = output;

}



/* LOGOUT FUNCTION */

function logout(){

localStorage.removeItem("loggedInUser");

localStorage.removeItem("loggedRole");

alert("Logged Out Successfully");

window.location.href = "index.html";

}
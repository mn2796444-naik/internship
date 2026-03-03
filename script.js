
let employees = [];


const form = document.getElementById("employeeForm");
const employeeList = document.getElementById("employeeList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const role = document.getElementById("role").value;
    const interviewDate = document.getElementById("interviewDate").value;

   
    if (!name || !email || !role || !interviewDate) {
        alert("Please fill all fields");
        return;
    }

   
    const interviewStatus = checkInterviewDate(interviewDate);

    
    const employee = {
        id: Date.now(),
        name,
        email,
        role,
        interviewDate,
        interviewStatus
    };

  
    employees.push(employee);

    displayEmployees();
    form.reset();
});


function checkInterviewDate(date) {
    const today = new Date();
    const selectedDate = new Date(date);

    if (selectedDate > today) {
        return "Scheduled";
    } else if (selectedDate.toDateString() === today.toDateString()) {
        return "Today";
    } else {
        return "Completed";
    }
}


function displayEmployees() {
    employeeList.innerHTML = "";

    employees.forEach(emp => {
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${emp.name}</strong> - ${emp.role} <br>
            Email: ${emp.email} <br>
            Interview: ${emp.interviewDate} (${emp.interviewStatus})
        `;
        employeeList.appendChild(li);
    });
}
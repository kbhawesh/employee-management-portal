
const form = document.getElementById("employeeForm")

const employeeTable = document.getElementById("employeeTable")

// let employees = [];
let employees = JSON.parse(localStorage.getItem("employees")) || [];

let employeeId = null;

form.addEventListener('submit', function(event){
    event.preventDefault();

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const department = document.getElementById("department").value;

    const salary = document.getElementById("salary").value;

    const employee = {
    id: Date.now(),
    // id: employees.length + 1,
    name: name,
    email : email,
    department : department,
    salary : salary
};

employees.push(employee);

//for save data into local storage
localStorage.setItem("employees", JSON.stringify(employees));

displayEmployees();

console.log(employees);

form.reset();

});

// ^

function displayEmployees(){
    employeeTable.innerHTML = "";

    employees.forEach(function(employee){

        const row = document.createElement("tr");

        row.innerHTML = `
        <td>${employee.id} </td>
        <td>${employee.name} </td>
        <td>${employee.email} </td>
        <td>${employee.department} </td>
        <td>${employee.salary} </td>
        
        <td> 
            <button class = "edit-btn" onclick = "editEmployee('${employee.id}')"> Edit </button>

            <button class = "delete-btn" onclick = "deleteEmployee(${employee.id})">Delete</button>
        </td>
        `;

        employeeTable.appendChild(row);
    });
}

//for delete employee
function deleteEmployee(id){

    const confirmDelete = confirm("Are you sure ?");

    if(confirmDelete){
        employees = employees.filter(function(employee){
            return employee.id !== id;
        })

        //for update local storage
        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );

        //refresh
        displayEmployees();
    }
}

//for edit employee

function editEmployee(id){

    const employee = employees.find(function(emp){
        return emp.id == id;
    });


    document.getElementById("name").value = employee.name;

    document.getElementById("email").value = employee.email;
    
    document.getElementById("department").value = employee.department;

    document.getElementById("salary").value = employee.salary;

    editEmployee = id;

    form.querySelector("button").textContent = "Update Employee";



        if(editEmployee){

                const employee = employees.find(function(emp){
                    return emp.id == editEmployeeId;
                });

                employee.name = name;
                employee.email = email;
                employee.department = department;
                employee.salary = salary;

                editEmployee = null;

                form.querySelector("button").textContent = "Save Employee";
        }
        else{

                const employee = {
                    id : Date.now(),
                    name : name,
                    email : email,
                    department : department,
                    salary : salary
                };

                employees.push(employee);
        }


        localStorage.setItem(
            "employees",
            JSON.stringify(employees)
        );


        displayEmployees();

        form.reset();

    

}







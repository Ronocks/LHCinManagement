//AI Help: some minor assistance fixing errors and validating functions 
let stfEM = false;
let stfEID = null;
async function getStf(req, res){
    try{
    const response = await fetch('http://localhost:3000/api/staff');
    const stff = await response.json();
    console.log(stff);
    const stfTable = document.getElementById('stfTable');
    stfTable.innerHTML = '';
    stff.forEach(stf => {
         console.log(stf.StaffID, stf.FirstName, stf.LastName);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${stf.StaffID}</td>
            <td>${stf.FirstName}</td>
            <td>${stf.LastName}</td>
            <td>${stf.Email}</td>
            <td>${stf.Phone}</td>
            <td>${stf.JobRole}</td>
            <td>
                <button onclick="editStf(${stf.StaffID})">Edit</button>
                <button onclick="deleteStf(${stf.StaffID})">Delete</button>
            </td>
        `;
        stfTable.appendChild(row);
    });
} 
catch (error) {
    console.error(error);
    alert('Failed to fetch staff members.');
}}

document.getElementById('LHStfForm').addEventListener('submit', async function(event)   {
    event.preventDefault();
    const newStf = {
        FirstName: document.getElementById('FirstName').value,
        LastName: document.getElementById('LastName').value,
        Email: document.getElementById('Email').value,
        Phone: document.getElementById('Phone').value,
        JobRole: document.getElementById('JobRole').value
    };
    try{
    let response;
    if (stfEM) {
        response = await fetch(`http://localhost:3000/api/staff/${stfEID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStf)
        });
    }else {
        response = await fetch('http://localhost:3000/api/staff', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newStf)
        });

    }



    if (!response.ok) {
        const error = await response.text();
        alert(error);
        return;
    }
    alert('Staff member added/updated successfully!');
    document.getElementById('LHStfForm').reset();
    stfEM = false;
    stfEID = null;
    document.getElementById('stfSubmit').textContent = 'Add Staff Member';
    await getStf();
} catch (error) {
    console.error(error);
    alert('Failed to add/update staff member.');
}
});


async function deleteStf(id) {
    if (!confirm('Are you sure  you want to delete staff?')) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/api/staff/${id}`, {
            method: 'DELETE'
        });

        if (response.ok) {
            const error = await response.text();
            alert(error);
            return;
        }

        alert('Staff member deleted');
        getStf();
    } catch (error) {
        console.error(error);
        alert('Failed to delete staff member.');
    }
}


async function editStf(id) {
    try {
        const response  = await fetch(`http://localhost:3000/api/staff`);
        const stff = await response.json();
        const stf = stff.find(s => s.StaffID === id);

        if (!stf) {
            alert('Cant find staff');
            return;
        }

        stfEM = true;
        stfEID = id;
        document.getElementById('FirstName').value = stf.FirstName;
        document.getElementById('LastName').value = stf.LastName;
        document.getElementById('Email').value = stf.Email;
        document.getElementById('Phone').value = stf.Phone;
        document.getElementById('JobRole').value = stf.JobRole;
        document.getElementById('stfSubmit').textContent = 'Update Staff Member';
    } catch (error) {
        console.error(error);
        alert('Failed to fetch staff member details.');
    }
}
getStf();

//AI Help: some minor assistance fixing errors and validating functions 
let clnEM = false;
let clnEID = null;


async function getCln(){
try {
    const response = await fetch('http://localhost:3000/api/cleaning');
    const cln = await response.json();

        const clnTable = document.getElementById('clnTable');
        clnTable.innerHTML = '';

        cln.forEach(c => {
            if (c.AssignmentID !== null) {
                const row = document.createElement('tr');

                row.innerHTML = `
                    <td>${c.AssignmentID}</td>
                    <td>${c.FirstName} ${c.LastName}</td>
                    <td>${c.ScreeningID}</td>
                    <td>${c.CleaningStat}</td>
                    <td>
                        <button onclick="editCln(${c.AssignmentID})">Edit</button>
                        <button onclick="delCln(${c.AssignmentID})">Delete</button>
                    </td>
                `;

                clnTable.appendChild(row);
            }
        });

    } catch (error) {
        console.error(error);
        alert('Failed to fetch cleaning list.');
    }
}


async function getClnStaff(){
    try {
        const response = await fetch('http://localhost:3000/api/staff');
        const staff = await response.json();

        const staffSelect = document.getElementById('ClnStaffID');

        staffSelect.innerHTML = '<option value="">Select Staff Member</option>';

        staff.forEach(stf => {
            const option = document.createElement('option');
            option.value = stf.StaffID;
            option.textContent = stf.FirstName + ' ' + stf.LastName;
            staffSelect.appendChild(option);
        });

    } catch (error) {
        console.error(error);
    }
}

async function getClnScr(){
    try {
        const response = await fetch('http://localhost:3000/api/screenings');
        const screenings = await response.json();

        const scrSelect = document.getElementById('ScreeningID');

        scrSelect.innerHTML = '<option value="">Select Screening</option>';

        screenings.forEach(scr => {
            const option = document.createElement('option');
            option.value = scr.ScreeningID;
            option.textContent = 'Screening ' + scr.ScreeningID +  ' - ' + scr.Title;
            scrSelect.appendChild(option);
        });

    } catch (error) {
        console.error(error);
    }
}
document.getElementById('LHClnForm').addEventListener('submit', async function(event){
    event.preventDefault();

    const newCln = {
        StaffID: document.getElementById('ClnStaffID').value,
        ScreeningID: document.getElementById('ScreeningID').value,
        CleaningStat: document.getElementById('CleaningStat').value
    };

    try {
        let response;

        if (clnEM) {
            response = await fetch(`http://localhost:3000/api/cleaning/${clnEID}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newCln)
            });
        } else {
            response = await fetch('http://localhost:3000/api/cleaning', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newCln)
            });
        }

        if (!response.ok) {
            const errorMessage = await response.text();
            alert(errorMessage);
            return;
        }

        alert(clnEM ? 'Cleaning assignment updated successfully' : 'Cleaning assignment added successfully');

        document.getElementById('LHClnForm').reset();

        clnEM = false;
        clnEID = null;
        document.getElementById('clnSubmit').textContent = 'Add Cleaning Assignment';

        await getCln();

    } catch (error) {
        console.error(error);
        alert('Failed to add/update cleaning assignment');
    }
});
async function delCln(id){
    if (!confirm('Are you sure you want to remove cleaning?')) {
        return;
    }

    try {
        const response = await fetch(`http://localhost:3000/api/cleaning/${id}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorMessage = await response.text();
            alert(errorMessage);
            return;
        }

        alert('Cleaning assignment removed');
        getCln();

    } catch (error) {
        console.error(error);
        alert('Couldnt remove cleaning assignment');
    }
}

async function editCln(id){
    try {
        const response = await fetch('http://localhost:3000/api/cleaning');
        const cln = await response.json();

        const assignment = cln.find(c => c.AssignmentID === id);

        if (!assignment) {
            alert('Cleaning assignment not found');
            return;
        }

        clnEM = true;
        clnEID = id;

        document.getElementById('ClnStaffID').value = assignment.StaffID;
        document.getElementById('ScreeningID').value = assignment.ScreeningID;
        document.getElementById('CleaningStat').value = assignment.CleaningStat;

        document.getElementById('clnSubmit').textContent = 'Update Cleaning Assignment';

    } catch (error) {
        console.error(error);
        alert('Failed to fetch cleaning assignment details');
    }
}
getCln();
getClnStaff();
getClnScr();

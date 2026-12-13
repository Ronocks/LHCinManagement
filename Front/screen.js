//AI Help: some minor assistance fixing errors and validating functions 
let scrEM = false;
let scrEID = null;

async function getScr(){
    const response = await fetch('http://localhost:3000/api/screenings');
    const screenings = await response.json();
    const scrTable = document.getElementById('scrTable');
    scrTable.innerHTML = '';
    screenings.forEach(scr => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${scr.ScreeningID}</td>
            <td>${scr.MovieID}</td>
            <td>${scr.Title}</td>
            <td>${scr.ScreenNum}</td>
            <td>${String(scr.ScreenDate).split('T')[0]}</td>
            <td>${scr.ScreenTime}</td>
            <td>${scr.ScreenFormat}</td>
    
            <td>
                <button onclick="editScr(${scr.ScreeningID})">Edit</button>
                <button onclick="delScr(${scr.ScreeningID})">Delete</button>
            </td>
        `;
        scrTable.appendChild(row);
    });
}

document.getElementById('clnSearch').addEventListener('input', function() {
    const search = this.value.toLowerCase();
    const rows = document.getElementById('clnTable').getElementsByTagName('tr');
    for (let row of rows) {
        row.style.display = row.textContent.toLowerCase().includes(search) ? '' : 'none';
    }
});

document.getElementById('scrSearch').addEventListener('input', function() {
    const search = this.value.toLowerCase();
    const rows = document.getElementById('scrTable').getElementsByTagName('tr');

    for (let row of rows) {
        row.style.display = row.textContent.toLowerCase().includes(search) ? '' : 'none';
    }
});

document.getElementById('LHScrForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newScr = {
        MovieID: document.getElementById('MovieID').value,
        ScreenNum: document.getElementById('ScreenNum').value,
        ScreenDate: document.getElementById('ScreenDate').value,
        ScreenTime: document.getElementById('ScreenTime').value,
        ScreenFormat: document.getElementById('ScreenFormat').value
    };

    let response;
    if (scrEM) {
        response = await fetch(`http://localhost:3000/api/screenings/${scrEID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newScr)
        });
    } else {
        response = await fetch('http://localhost:3000/api/screenings', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newScr)
        });
    }
    if (response.ok) {
       alert('Screening added');
    } else {
        alert('Couldnt add screening');
    }

    document.getElementById('LHScrForm').reset();
    document.getElementById('scrSubmit').textContent = 'Add Screening';
    scrEM = false;
    scrEID = null;
    await getScr();
});

async function delScr(id) {
    if (confirm('Are you sure you want to delete this screening?')) {
        const response = await fetch(`http://localhost:3000/api/screenings/${id}`, {
            method: 'DELETE'
        });
        
        if (response.ok) {
            alert('Screening deleted successfully!');
            getScr();
        } else {
            const error = await response.text();
            alert('Could not delete screening: ' + error);
        }
    }
}

async function editScr(id) {
    const response = await fetch(`http://localhost:3000/api/screenings`);
    const screenings = await response.json();
    const scr = screenings.find(s => s.ScreeningID === id);

    if (!scr) {
        alert('Screening not found!');
        return;
    }

    scrEM = true;
    scrEID = id;

    document.getElementById('MovieID').value = scr.MovieID;
    document.getElementById('ScreenNum').value = scr.ScreenNum;
    document.getElementById('ScreenDate').value = String(scr.ScreenDate).split('T')[0];
    document.getElementById('ScreenTime').value = scr.ScreenTime.slice(0, 5);
    document.getElementById('ScreenFormat').value = scr.ScreenFormat;
    document.getElementById('scrSubmit').textContent = 'Update Screening';
}

getScr();
//AI Help: some minor assistance fixing errors and validating functions 
let eMode = false;
let eID = null;
async function getMov(req, res){
    const response = await fetch('http://localhost:3000/api/movies');
    const movies = await response.json();
    const movTable = document.getElementById('movTable');
    movTable.innerHTML = '';
    movies.forEach(mo => {
        const row = `
        <tr>
            <td>${mo.MovieID}</td>
            <td>${mo.Title}</td>
            <td>${mo.Genre}</td>
            <td>${mo.Duration}</td>
            <td>${mo.AgeRating}</td>
            <td>${mo.ReleaseDate}</td>
            <td>${mo.FinalShowing}</td>
            <td>${mo.Description}</td>
            <td>
            <button onclick="editMovie(${mo.MovieID})">Edit</button>
            <button onclick="delMovie(${mo.MovieID})">Delete</button></td>
        </tr>
        `;
        movTable.innerHTML += row;
    });
}

document.getElementById('movSearch').addEventListener('input', function() {
    const search = this.value.toLowerCase();
    const rows = document.getElementById('movTable').getElementsByTagName('tr');
    for (let row of rows) {
        row.style.display = row.textContent.toLowerCase().includes(search) ? '' : 'none';
    }
});

document.getElementById('LHMovForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const newMov = {
        Title: document.getElementById('Title').value,
        Genre: document.getElementById('Genre').value,
        Duration: document.getElementById('Duration').value,
        AgeRating: document.getElementById('AgeRating').value,
        ReleaseDate: document.getElementById('ReleaseDate').value ,
        FinalShowing: document.getElementById('FinalShowing').value,
        Description: document.getElementById('Description').value
    };

    if (eMode === true) {
        await fetch(`http://localhost:3000/api/movies/${eID}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newMov)
        });
        eMode = false;
        eID = null;
    } else {
        await fetch('http://localhost:3000/api/movies', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(newMov)
        });
    }
    document.getElementById('LHMovForm').reset();
    await getMov();
});

async function delMovie(id) {
    await fetch(`http://localhost:3000/api/movies/${id}`, {
        method: 'DELETE'
    });
    await getMov();
}

async function editMovie(id) {
    const response = await fetch(`http://localhost:3000/api/movies`);
    const movies = await response.json();
    const movie = movies.find(m => m.MovieID === id);
    eMode = true;
    eID = id;

    document.getElementById('Title').value = movie.Title;
    document.getElementById('Genre').value = movie.Genre;
    document.getElementById('Duration').value = movie.Duration;
    document.getElementById('AgeRating').value = movie.AgeRating;
    document.getElementById('ReleaseDate').value = movie.ReleaseDate.split('T')[0];
    document.getElementById('FinalShowing').value = movie.FinalShowing.split('T')[0];
    document.getElementById('Description').value = movie.Description;

    await getMov();
}

getMov();
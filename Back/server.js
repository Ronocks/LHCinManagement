//AI Help: minor help ensuring connections
const express = require('express');
const {poolPromise} = require('./db');
const movieRoutes = require('./routes/movieR');
const screenRoutes = require('./routes/screenR');
const staffRoutes = require('./routes/staffR');
const cleanRoutes = require('./routes/cleanR');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../Front')));
app.use('/api/movies', movieRoutes);
app.use('/api/screenings', screenRoutes);
app.use('/api/staff', staffRoutes);
app.use('/api/cleaning', cleanRoutes);
app.get('/test-db', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Movies');
        res.json(result.recordset);
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed.');
    }
});

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running at http://localhost:${port}`);
    });
}

module.exports = app;
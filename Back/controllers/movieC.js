//AI Help: some formating and function validation/fixing
const {sql, poolPromise} = require('../db');

async function getMov(req, res){
    try {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT * FROM Movies');
    res.json(result.recordset);
}  catch (error) {
    console.error(error);
    res.status(500).send('Database connection or query failed.');
}}

async function addMov(req, res){
    try {
    const movTitle = req.body.Title;
    const movGenre = req.body.Genre;
    const movDur = req.body.Duration;
    const movAR = req.body.AgeRating;
    const movRD = req.body.ReleaseDate;
    const movFS = req.body.FinalShowing;
    const movDes = req.body.Description;
    const pool = await poolPromise;

    await pool.request()
    .input('Title', sql.NVarChar(150), movTitle)
    .input('Genre', sql.NVarChar(50), movGenre)
    .input('Duration', sql.Int, movDur)
    .input('AgeRating', sql.NVarChar(10), movAR)
    .input('ReleaseDate', sql.Date, movRD)
    .input('FinalShowing', sql.Date, movFS)
    .input('Description', sql.NVarChar(500), movDes)
    .query('INSERT INTO Movies (Title, Genre, Duration, AgeRating, ReleaseDate, FinalShowing, Description) VALUES (@Title, @Genre, @Duration, @AgeRating, @ReleaseDate, @FinalShowing, @Description)');
    res.json({message: 'Movie added to LH Cinema database'});
} catch (error) {
    console.error(error);
    res.status(500).send('Database connection or query failed.');
}}


async function updMov(req, res){
    try {
    const movID = req.params.id;
    const movTitle = req.body.Title;
    const movGenre = req.body.Genre;
    const movDur = req.body.Duration;
    const movAR = req.body.AgeRating;
    const movRD = req.body.ReleaseDate;
    const movFS = req.body.FinalShowing;
    const movDes = req.body.Description;
    const pool = await poolPromise;

    await pool.request()
    .input('MovieID', sql.Int, movID)
    .input('Title', sql.NVarChar(150), movTitle)
    .input('Genre', sql.NVarChar(50), movGenre)
    .input('Duration', sql.Int, movDur)
    .input('AgeRating', sql.NVarChar(10), movAR)
    .input('ReleaseDate', sql.Date, movRD)
    .input('FinalShowing', sql.Date, movFS)
    .input('Description', sql.NVarChar(500), movDes)
    .query('UPDATE Movies SET Title = @Title, Genre = @Genre, Duration = @Duration, AgeRating = @AgeRating, ReleaseDate = @ReleaseDate, FinalShowing = @FinalShowing, Description = @Description WHERE MovieID = @MovieID');
    res.json({message: 'Movie updated in LH Cinema database'});
} catch (error) {
    console.error(error);
    res.status(500).send('Database connection or query failed.');
}}

async function delMov(req, res){
    try{
    const movID = req.params.id;
    const pool = await poolPromise;

    await pool.request()
    .input('MovieID', sql.Int, movID)
    .query('DELETE FROM Movies WHERE MovieID = @MovieID');
    res.json({message: 'Movie deleted from LH Cinema database'});
} catch (error) {
    console.error(error);
    res.status(500).send('Database connection or query failed.');
}}

module.exports = {
    getMov,
    addMov,
    updMov,
    delMov
};

//AI Help: some formating and function validation/fixing
const {sql, poolPromise} = require('../db');

async function getScr(req, res){
    try {
    const pool = await poolPromise;
    const result = await pool.request().query('SELECT Screenings.*, Movies.Title FROM Screenings INNER JOIN Movies ON Screenings.MovieID = Movies.MovieID');
    res.json(result.recordset);
}  catch (error) {
    console.error(error);
    res.status(500).send('Database connection or query failed.');
}
}

async function addScr(req, res){
    try {
        const movID = req.body.MovieID;
        const scrNum = req.body.ScreenNum;
        const scrDate = req.body.ScreenDate;
        const scrTime = req.body.ScreenTime;
        const scrForm = req.body.ScreenFormat;
        const pool = await poolPromise;

        await pool.request()
        .input('MovieID', sql.Int, movID)
        .input('ScreenNum', sql.Int, scrNum)
        .input('ScreenDate', sql.Date, scrDate)
        .input('ScreenTime', sql.VarChar(8), scrTime)
        .input('ScreenFormat', sql.NVarChar, scrForm)
        .query('INSERT INTO Screenings (MovieID, ScreenNum, ScreenDate, ScreenTime, ScreenFormat) VALUES (@MovieID, @ScreenNum, @ScreenDate, @ScreenTime, @ScreenFormat)');
        res.json({message: 'Screening added to LH Cinema database'});
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed.');
    }}

    async function updScr(req, res){
        try {
            const scrID = req.params.id;
            const movID = req.body.MovieID;
            const scrNum = req.body.ScreenNum;
            const scrDate = req.body.ScreenDate;
            const scrTime = req.body.ScreenTime;
            const scrForm = req.body.ScreenFormat;
            const pool = await poolPromise;

            await pool.request()
            .input('ScreeningID', sql.Int, scrID)
            .input('MovieID', sql.Int, movID)
            .input('ScreenNum', sql.Int, scrNum)
            .input('ScreenDate', sql.Date, scrDate)
            .input('ScreenTime', sql.VarChar(8), scrTime)
            .input('ScreenFormat', sql.NVarChar, scrForm)
            .query('UPDATE Screenings SET MovieID = @MovieID, ScreenNum = @ScreenNum, ScreenDate = @ScreenDate, ScreenTime = @ScreenTime, ScreenFormat = @ScreenFormat WHERE ScreeningID = @ScreeningID');
            res.json({message: 'Screening updated in LH Cinema database'});
        } catch (error) {
            console.error(error);
            res.status(500).send('Database connection or query failed.');
        }}

        async function delScr(req, res){
            try{
                const scrID = req.params.id;
                const pool = await poolPromise;
                await pool.request()
                .input('ScreeningID', sql.Int, scrID)
                .query('DELETE FROM Screenings WHERE ScreeningID = @ScreeningID');
                res.json({message: 'Screening deleted from LH Cinema database'});
            } catch (error) {
                console.error(error);
                res.status(500).send('Database connection or query failed.');
            }
        }

module.exports = {
    getScr,
    addScr,
    updScr,
    delScr
};


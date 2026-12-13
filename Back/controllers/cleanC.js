//AI Help: some formating and function validation/fixing
const {sql, poolPromise} = require('../db');

async function getCln(req, res){
    try {
        const pool = await poolPromise;
        const result = await pool.request().query(`
            SELECT 
            Staff.StaffID,
            Staff.FirstName,
            Staff.LastName,
            Staff.Email,
            CleaningAssignments.AssignmentID,
            CleaningAssignments.ScreeningID,
            CleaningAssignments.CleaningStat
            FROM Staff LEFT JOIN CleaningAssignments ON Staff.StaffID = CleaningAssignments.StaffID`);
            res.json(result.recordset);
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed.');
    }
}


async function addCln(req, res){
    try {
        const stfID = req.body.StaffID;
        const scrID = req.body.ScreeningID;
        const clnStat = req.body.CleaningStat;
        const pool = await poolPromise;
        await pool.request()
        .input('StaffID', sql.Int, stfID)
        .input('ScreeningID', sql.Int, scrID)
        .input('CleaningStat', sql.NVarChar(50), clnStat)
        .query('INSERT INTO CleaningAssignments (StaffID, ScreeningID, CleaningStat) VALUES (@StaffID, @ScreeningID, @CleaningStat)');
        res.json({message: 'Cleaning assignment added to LH Cinema database'});
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed.');
    }
}

async function updCln(req, res){
    try {
        const assID = req.params.id;
        const stfID = req.body.StaffID;
        const scrID = req.body.ScreeningID;
        const clnStat = req.body.CleaningStat;
        const pool = await poolPromise;
        await pool.request()
        .input('AssignmentID', sql.Int, assID)
        .input('StaffID', sql.Int, stfID)
        .input('ScreeningID', sql.Int, scrID)
        .input('CleaningStat', sql.NVarChar(50), clnStat)
        .query('UPDATE CleaningAssignments SET StaffID = @StaffID, ScreeningID = @ScreeningID, CleaningStat = @CleaningStat WHERE AssignmentID = @AssignmentID');
        res.json({message: 'Cleaning assignment updated in LH Cinema database'});
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed.');
    }
}
async function delCln(req, res){
    try{
        const assID = req.params.id;
        const pool = await poolPromise;
        await pool.request()
        .input('AssignmentID', sql.Int, assID)
        .query('DELETE FROM CleaningAssignments WHERE AssignmentID = @AssignmentID');
        res.json({message: 'Cleaning assignment deleted from LH Cinema database'});
    } catch (error) {
        console.error(error);
        res.status(500).send('Database connection or query failed');
    }
}
module.exports = {
    getCln,
    addCln,
    updCln,
    delCln
};
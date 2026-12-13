//AI Help: some formating and function validation/fixing
const {sql, poolPromise} = require('../db');

async function getStf(req, res){
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT * FROM Staff');
        res.json(result.recordset);
    } catch (error) {console.error(error);
        res.status(500).send('Database connection or query failed.');
    }
}

async function addStf(req, res){
    try{
       const FNm = req.body.FirstName;
       const LNm = req.body.LastName;
       const Em = req.body.Email;
       const Ph = req.body.Phone;
       const JR = req.body.JobRole;
       const pool = await poolPromise;

       await pool.request()
        .input('FirstName', sql.NVarChar(50), FNm)
        .input('LastName', sql.NVarChar(50), LNm)
        .input('Email', sql.NVarChar(100), Em)
        .input('Phone', sql.NVarChar(20), Ph)
        .input('JobRole', sql.NVarChar(50), JR)
        .query('INSERT INTO Staff (FirstName, LastName,  Email, Phone, JobRole) VALUES (@FirstName, @LastName, @Email, @Phone, @JobRole)');
        res.json({message: 'Staff member added to LH Cinema database'});
    } catch (error) {
        console.error(error);
        res.status(500).send('Failed to add staff member.');
    
    }}

    async function updStf(req, res){
        try{
            const stfID = req.params.id;
            const FNm = req.body.FirstName;
            const LNm = req.body.LastName;
            const Em = req.body.Email;
            const Ph = req.body.Phone;
            const JR = req.body.JobRole;
            const pool = await poolPromise;

            await pool.request()
            .input('StaffID',  sql.Int, stfID)
            .input('FirstName', sql.NVarChar(50), FNm)
            .input('LastName', sql.NVarChar(50), LNm)
            .input('Email', sql.NVarChar(100), Em)
            .input('Phone', sql.NVarChar(20), Ph)
            .input('JobRole', sql.NVarChar(50), JR)
            .query('UPDATE Staff SET FirstName = @FirstName,  LastName = @LastName,  Email = @Email, Phone = @Phone, JobRole = @JobRole WHERE StaffID = @StaffID');
            res.json({message: 'Staff member updated in LH Cinema database'});
        } catch (error) {
            console.error(error);
            res.status(500).send('Failed to update staff member.');
        }
    }

    async function delStf(req, res){
        try{
            const stfID = req.params.id;
            const pool = await  poolPromise;

            await pool.request()
            .input('StaffID', sql.Int, stfID)
            .query('DELETE FROM Staff WHERE StaffID = @StaffID');
            res.json({message: 'Staff member deleted from LH Cinema database'});
        } catch (error) {
            console.error(error);
            res.status(500).send('Failed to delete staff member.');
        }

    }

    module.exports = {
        getStf,
        addStf,
        updStf,
        delStf
    };
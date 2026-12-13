//AI Help: provided a good bit of guidance with creating and structuring tests
const request = require('supertest');
const app = require('../Back/server');
const { poolPromise } = require('../Back/db');

describe('Movie + Screen API test', () => {

    test('retrieve movies', async () => {
        const response = await request(app)
            .get('/api/movies')
            .expect(200);

        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
        expect(response.body[0]).toHaveProperty('MovieID');
        expect(response.body[0]).toHaveProperty('Title');
    });

    afterAll(async () => {
        const pool = await poolPromise;
        await pool.close();
    });

});

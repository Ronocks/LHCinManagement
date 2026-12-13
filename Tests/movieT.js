//AI Help: provided a good bit of guidance with creating and structuring tests
jest.mock('../Back/db', () => {
    const mockRequest = {
        input: jest.fn().mockReturnThis(),
        query: jest.fn()
    };
    const mockPool = {
    request: jest.fn(() => mockRequest)
    };


    return {
        sql: {
            Int: 'Int',
            NVarChar: jest.fn(() => 'NVarChar'),
            Date: 'Date',
            VarChar: jest.fn(() => 'VarChar')
         },
        poolPromise: Promise.resolve(mockPool),
        __mockRequest: mockRequest,
        __mockPool: mockPool
    };
});

const { getMov, addMov, updMov, delMov } = require('../Back/controllers/movieC');

const { __mockRequest: mockRequest } = require('../Back/db');

describe('Movie Controller Tests', () => {
    let res;
    beforeEach(() => { jest.clearAllMocks();
        mockRequest.query.mockResolvedValue({
            recordset: [{ MovieID: 1 }]
        });

        res = { json: jest.fn(), status: jest.fn().mockReturnThis(), send: jest.fn()};
    });

    test('get Mov', async () => {
        await getMov({}, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/SELECT/i)
        );
        expect(res.json).toHaveBeenCalledWith([
            { MovieID: 1 }
        ]);
    });

    test('should add a movie', async () => {
        const req = {
            body: {
                Title: 'My Movie',
                Genre: 'Comedy',
                Duration: 100,
                AgeRating: 'PG',
                ReleaseDate: '2026-09-22',
                FinalShowing: '2027-12-25',
                Description: 'My description blah blah'
            }
        };

        await addMov(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/INSERT\s+INTO\s+Movies/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('update Mov', async () => {
        const req = {
            params: { id: 1 },
            body: {
                Title: 'My Updated Movie',
                Genre: 'Drama',
                Duration: 110,
                AgeRating: '12A',
                ReleaseDate: '2026-09-22',
                FinalShowing: '2027-12-25',
                Description: 'My updated description blah blah'
            }
        };
        await updMov(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/UPDATE\s+Movies/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('del Mov', async () => {
        const req = {
            params: { id: 1 }
        };
        await delMov(req, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/DELETE\s+FROM\s+Movies/i)
        );
        expect(res.json).toHaveBeenCalled();
    });
});

//AI Help: provided a good bit of guidance with creating and structuring tests
jest.mock('../Back/db', () => {
    const mockRequest = {
        input: jest.fn().mockReturnThis(),
        query: jest.fn()
    };

    const mockPool = {request: jest.fn(() => mockRequest)
    };

    return {
        sql: {
            Int: 'Int',
            NVarChar: jest.fn(() => 'NVarChar'),
            Date: 'Date',
            VarChar: jest.fn(() => 'VarChar'),
            Time: 'Time'
        },
        poolPromise: Promise.resolve(mockPool),
        __mockRequest: mockRequest,
        __mockPool: mockPool
    };
});

const { getScr, addScr, updScr, delScr } = require('../Back/controllers/screenC');

const { __mockRequest: mockRequest } = require('../Back/db');
describe('Screening Test', () => {
let res;

beforeEach(() => {
    jest.clearAllMocks();
    mockRequest.query.mockResolvedValue({
            recordset: [{ ScreeningID: 1 }]
    });

    res = {
        json: jest.fn(),
        status: jest.fn().mockReturnThis(),
        send: jest.fn()
    };
    });

test('get Scr', async () => {
        await getScr({}, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/SELECT/i)
        );
        expect(res.json).toHaveBeenCalledWith([
            { ScreeningID: 1 }
        ]);
    });

    test('add Scr', async () => {
        const req = {
            body: {
                MovieID: 1,
                ScreenNum: 1,
                ScreenDate: '2026-12-05',
                ScreenTime: '18:30',
                ScreenFormat: 'Standard'
            }
        };
        await addScr(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/INSERT\s+INTO\s+Screenings/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('update Scr', async () => {
        const req = {
            params: { id: 1 },
            body: {
                MovieID: 1,
                ScreenNum: 2,
                ScreenDate: '2026-12-06',
                ScreenTime: '19:00',
                ScreenFormat: '3D'
            }
        };
        await updScr(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/UPDATE\s+Screenings/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('del Scr', async () => {
        const req = {
            params: { id: 1 }
        };
        await delScr(req, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/DELETE\s+FROM\s+Screenings/i)
        );
        expect(res.json).toHaveBeenCalled();
    });
});

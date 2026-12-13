//AI Help: provided a good bit of guidance with creating and structuring tests
jest.mock('../Back/db', () => {
    const mockRequest = {
    input: jest.fn().mockReturnThis() ,
    query: jest.fn()
    };
    const mockPool = {
        request: jest.fn(() => mockRequest)
    };

    return {
        sql: { Int: 'Int',NVarChar: jest.fn(() => 'NVarChar'), VarChar: jest.fn(() => 'VarChar') },
        poolPromise: Promise.resolve(mockPool),
        __mockRequest: mockRequest,
        __mockPool: mockPool
    };
});

const { getCln, addCln, updCln, delCln } = require('../Back/controllers/cleanC');

const { __mockRequest: mockRequest } = require('../Back/db');

describe('CC Test', () => {
    let res;

    beforeEach(() => {
        jest.clearAllMocks();
        mockRequest.query.mockResolvedValue({
            recordset: [{ AssignmentID: 1 }]
        });
        res =  {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
            send: jest.fn() };
    });

    test('get CA', async () => {
        await getCln({}, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/SELECT/i)
        );
        expect(res.json).toHaveBeenCalledWith([
            { AssignmentID: 1 }
        ]);
    });

    test('add CA', async () => {
         const req = {
            body: {
                StaffID: 1,
                ScreeningID: 1,
                CleaningStat: 'Pending'
            }
        };

        await addCln(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/INSERT\s+INTO\s+CleaningAssignments/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('update CA', async () => {
        const req = {
            params: { id: 1 },
                body: {
                StaffID: 1,
                ScreeningID: 2,
                CleaningStat: 'Done'
            }
        };

        await updCln(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/UPDATE\s+CleaningAssignments/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('delete CA', async () => {
        const req = {
            params: { id: 1 }
        };

        await delCln(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/DELETE\s+FROM\s+CleaningAssignments/i)
        );
        expect(res.json).toHaveBeenCalled();
    });
});

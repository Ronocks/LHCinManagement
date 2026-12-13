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
            VarChar: jest.fn(() => 'VarChar')
        },
        poolPromise: Promise.resolve(mockPool),
        __mockRequest: mockRequest,
        __mockPool: mockPool
    };
});

const { getStf, addStf, updStf, delStf } =
    require('../Back/controllers/staffC');

const { __mockRequest: mockRequest } = require('../Back/db');

describe('Staff Test', () => {
    let res;

    beforeEach(() => {
        jest.clearAllMocks();
        mockRequest.query.mockResolvedValue({
            recordset: [{ StaffID: 1 }]
        });
        res = {
            json: jest.fn(),
            status: jest.fn().mockReturnThis(),
            send: jest.fn()
        };
    });

    test('get Stf', async () => {
        await getStf({}, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/SELECT/i)
        );
        expect(res.json).toHaveBeenCalledWith([
            { StaffID: 1 }
        ]);
    });

    test('add Stf', async () => {
        const req = {
            body: {
                FirstName: 'Mike',
                LastName: 'Mike',
                Email: 'mike@email.com',
                Phone: '0896352732',
                JobRole: 'Cleaning'
            }
        };

        await addStf(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/INSERT\s+INTO\s+Staff/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('upd Stf', async () => {
        const req = {
            params: { id: 1 },
            body: {
                FirstName: 'Sike',
                LastName: 'Sike',
                Email: 'sike@email.com',
                Phone: '0896352732',
                JobRole: 'Manager'
            }
        };

        await updStf(req, res);
        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/UPDATE\s+Staff/i)
        );
        expect(res.json).toHaveBeenCalled();
    });

    test('del Stf', async () => {
        const req = {
            params: { id: 1 }
        };

        await delStf(req, res);

        expect(mockRequest.query).toHaveBeenCalledWith(
            expect.stringMatching(/DELETE\s+FROM\s+Staff/i)
        );
        expect(res.json).toHaveBeenCalled();
    });
});

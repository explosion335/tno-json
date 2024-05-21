import { NextFunction, Request, Response } from "express";
import { clientErrorHandler } from '../src/clientErrorHandler';


describe('clientErrorHandler', () => {
  let mockReq: Partial<Request>;
  let mockRes: Partial<Response>;
  let mockNext: NextFunction;
  let mockStatus: jest.Mock;
  let mockSend: jest.Mock;

  beforeEach(() => {
    mockReq = {};
    mockSend = jest.fn();
    mockStatus = jest.fn().mockReturnValue({ send: mockSend });
    mockRes = {
      status: mockStatus
    };
    mockNext = jest.fn();
  });

  test('should send a 400 response if there is a SyntaxError', () => {
    const err = new SyntaxError('Unexpected token o in JSON at position 1');
    clientErrorHandler(err , mockReq as Request, mockRes as Response, mockNext);
    expect(mockStatus).toHaveBeenCalledWith(400);
    expect(mockSend).toHaveBeenCalledWith({
      status: 400,
      message: "Request body is not well formed",
      error: err.message
    });
    expect(mockNext).not.toHaveBeenCalled();
  });

  test('next() should be called', () => {
    const err = new Error("Skip");
    clientErrorHandler(err , mockReq as Request, mockRes as Response, mockNext);
    expect(mockNext).toHaveBeenCalled();
  });


});

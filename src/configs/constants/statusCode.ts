import httpStatus from 'http-status-codes';

export enum StatusCode {
    BAD_REQUEST = httpStatus.BAD_REQUEST,
    UNAUTHORIZED = httpStatus.UNAUTHORIZED,
    BAD_GATEWAY = httpStatus.BAD_GATEWAY,
    VALIDATION = httpStatus.FORBIDDEN,
    SUCCESS = httpStatus.ACCEPTED,
    FORBIDDEN = httpStatus.FORBIDDEN
}


const successResponseBody = {
    err: {},
    data: {},
    message: 'Successfully processed the request',
    success: true
}

const errorResponseBody = {
    err: {},
    data: {},
    message: 'Something went wrong, cannot process the request',
    success: false
}

const formatError = (error) => {
    if (!error) return {};
    if (typeof error === 'string') return error;
    if (error.err) return error.err;
    if (error.message) return error.message;
    return error;
};

module.exports = {
    successResponseBody,
    errorResponseBody,
    formatError
};
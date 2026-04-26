const { STATUS } = require("../constant");

// helper: validation error formatter

const formatValidationError = (error) => {
  const err = {};

  Object.keys(error.errors || {}).forEach((key) => {
    err[key] = error.errors[key].message;
  });

  return {
    err,
    code: STATUS.UNPROCESSABLE_ENTITY,
  };
};

module.exports = formatValidationError;
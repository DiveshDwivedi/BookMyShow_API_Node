const userRepo = require('../repositories/user.repository');

const {
  USER_ROLE,
  USER_STATUS,
  STATUS
} = require('../utils/constant');

const formatValidationError = require('../utils/errors/formatValidationError');


// =======================
// ⭐ CREATE USER
// =======================
const createUser = async (data) => {
  try {
    // business rules (SERVICE LAYER responsibility)
    if (!data.userRole || data.userRole === USER_ROLE.customer) {
      if (data.userStatus && data.userStatus !== USER_STATUS.approved) {
        throw {
          err: "We cannot set any other status for customer",
          code: STATUS.BAD_REQUEST,
        };
      }
    }

    if (data.userRole && data.userRole !== USER_ROLE.customer) {
      data.userStatus = USER_STATUS.pending;
    }

    const user = await userRepo.create(data);
    return user;
  } catch (error) {
    if (error.name === "ValidationError") {
      throw formatValidationError(error);
    }
    throw error;
  }
};


// =======================
// ⭐ GET USER BY EMAIL
// =======================
const getUserByEmail = async (email) => {
  try {
    const user = await userRepo.findByEmail(email);

    if (!user) {
      throw {
        err: "No user found for the given email",
        code: STATUS.NOT_FOUND,
      };
    }

    return user;
  } catch (error) {
    throw error;
  }
};


// =======================
// ⭐ GET USER BY ID
// =======================
const getUserById = async (id) => {
  try {
    const user = await userRepo.findById(id);

    if (!user) {
      throw {
        err: "No user found for the given id",
        code: STATUS.NOT_FOUND,
      };
    }

    return user;
  } catch (error) {
    throw error;
  }
};


// =======================
// ⭐ UPDATE USER ROLE / STATUS
// =======================
const updateUserRoleOrStatus = async (data, userId) => {
  try {
    const updateQuery = {};

    if (data.userRole) updateQuery.userRole = data.userRole;
    if (data.userStatus) updateQuery.userStatus = data.userStatus;

    const user = await userRepo.updateById(userId, updateQuery);

    if (!user) {
      throw {
        err: "No user found for the given id",
        code: STATUS.NOT_FOUND,
      };
    }

    return user;
  } catch (error) {
    if (error.name === "ValidationError") {
      throw formatValidationError(error);
    }
    throw error;
  }
};


// =======================
// EXPORT
// =======================
module.exports = {
  createUser,
  getUserByEmail,
  getUserById,
  updateUserRoleOrStatus,
};
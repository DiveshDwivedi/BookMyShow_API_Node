const userService = require('../services/user.service');
const jwt = require("jsonwebtoken");
const {user} = require('../models/user.model')
const {successResponseBody, errorResponseBody, formatError} = require('../utils/responseBody');
const { STATUS } = require('../utils/constant');

const signUp = async (req, res) => {
    try {
        const response = await userService.createUser(req.body);
        successResponseBody.data = response;
        successResponseBody.message = "Successfully registered a user";
        return res.status(201).json(successResponseBody);
    } catch (error) {
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}

const signIn = async (req, res) => {
  try {
    const user = await userService.getUserByEmail(req.body.email);

    // 🔴 FIX: user might not exist
    if (!user) {
      return res.status(404).json({
        success: false,
        data: {},
        err: "User not found with this email"
      });
    }

    const isValidPassword = await user.isValidPassword(req.body.password);

    if (!isValidPassword) {
      return res.status(401).json({
        success: false,
        data: {},
        err: "Invalid password for the given email"
      });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.AUTH_KEY,
      { expiresIn: "1h" }
    );

    return res.status(200).json({
      success: true,
      data: {
        email: user.email,
        role: user.userRole,
        status: user.userStatus,
        token: token
      },
      err: null,
      message: "User signed in successfully"
    });

  } catch (error) {
    console.log("Caught error:", error);

    return res.status(error?.code || 500).json({
      success: false,
      data: {},
      err: error?.err || error?.message || "Something went wrong"
    });
  }
};

const resetPassword = async (req, res) => {
    try {
        const userData = await userService.getUserById(req.user);
        const isOldPasswordCorrect = await user.isValidPassword(req.body.oldPassword);
        if(!isOldPasswordCorrect) {
            throw {err: 'Invalid old password, please write the correct old password', code: 403};
        }
        user.password = req.body.newPassword;
        await user.save();
        successResponseBody.data = userData;
        successResponseBody.message = 'Successfully updated the password for the given user';
        return res.status(200).json(successResponseBody);
    } catch (error) {
        console.log(error)
        if(error.err) {
            errorResponseBody.err = error.err;
            return res.status(error.code).json(errorResponseBody);
        }
        errorResponseBody.err = error;
        return res.status(500).json(errorResponseBody);
    }
}


module.exports = {
    signUp, signIn, resetPassword
}
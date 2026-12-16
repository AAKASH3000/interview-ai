const {Router} = require("express");
const authController = require("../controller/auth.controller");

const authRouter = Router();


/** 
  @route Post /api/auth/register
  @description Register a new user
  @access Public
*/

authRouter.post("/register",authController.registerUserController);


/**
 * 
 * @route Post /api/auth/login
 * @description Login a user
 * @access Public
 */

module.exports = authRouter;
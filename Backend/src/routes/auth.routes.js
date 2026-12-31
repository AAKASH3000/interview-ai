const {Router} = require("express");
const authController = require("../controller/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware")

const authRouter = Router();


/** 
  @route Post /api/auth/register
  @description Register a new user
  @access Public
*/

authRouter.post("/register",authController.registerUserController);


/**(js doc comment)
 * @route Post /api/auth/login
 * @description Login a user with emain and password
 * @access Public
 */

authRouter.post("/login",authController.loginUserController);

/**
 * @route Get /api/auth/logout
 * @description clear token from cookie and add the token in the blacklist
 * @access Public
 */

authRouter.get("/logout",authController.logoutUserController);

/**
 * @route GET /api/auth/get-me
 * @description get the current logged user details
 * @access private
 */

authRouter.get("/get-me",authMiddleware.authUser,authController.getMeController);




module.exports = authRouter;
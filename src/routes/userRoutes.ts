import { Router } from "express";
import { createUser, deleteUserById, getAllUsers, getUserById, login, updateUser } from "../controllers/userController";
import { checkJWT } from "../middleware/auth";
import { checkAuthorizeRole } from "../middleware/authRoles";

const route = Router();
route.post('/register',createUser);
route.post('/login',login);
route.get('/get',checkJWT,checkAuthorizeRole(['admin']),getAllUsers);
route.get('/get/:id',checkJWT,checkAuthorizeRole(['admin']),getUserById);
route.put('/update/:id',checkJWT,checkAuthorizeRole(['admin']),updateUser)
route.delete('/delete/:id',checkJWT,checkAuthorizeRole(['admin']),deleteUserById)

export default route;
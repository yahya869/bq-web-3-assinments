import { Router } from "express";
import { createUser, deleteUserById, getAllUsers, getUserById, updateUser } from "../controllers/userController";

const route = Router();
route.post('/create',createUser);
route.get('/get',getAllUsers);
route.get('/get/:id',getUserById);
route.put('/update/:id',updateUser)
route.delete('/delete/:id',deleteUserById)

export default route;
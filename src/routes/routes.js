import { Router } from "express";
import {register, login} from '../controllers/controller.js'

const router = Router();

router.post('/api/v1/register', register);
router.post('/api/v1/login', login);

export default router;
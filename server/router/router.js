import { Router } from "express";
const router = Router();
import { ai_dispatch } from "../controller/ai_controll.js";
import { telegramget } from "../controller/telegramcontroll.js";

router.post("/apiai",ai_dispatch)
router.get("/test",telegramget)

export default router
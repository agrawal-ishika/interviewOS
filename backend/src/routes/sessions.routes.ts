import { Router } from "express";
import {
  startSession,
  endSession,
  getSession,
  getLatestSession,
} from "../controllers/sessions.controller";

const router = Router();

router.get('/latest', getLatestSession); 

/**
 * POST /api/sessions
 */
router.post("/", startSession);

/**
 * POST /api/sessions/:sessionId/end
 */
router.post("/:sessionId/end", endSession);


export default router;

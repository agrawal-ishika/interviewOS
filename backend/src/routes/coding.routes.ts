import { Router } from "express";
import { submitCodingResult } from "../controllers/coding.controller";

const router = Router();

/**
 * POST /api/coding
 */
router.post("/", submitCodingResult);

export default router;

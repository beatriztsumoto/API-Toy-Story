import express from "express";
import { createPersonagens, deletePersonagem, getAllPersonagens, getPersonagensById, updatePersonagens } from "../controllers/personagensController.js";

const router = express.Router();

router.get("/", getAllPersonagens);
router.get("/:id", getPersonagensById);
router.post("/", createPersonagens);
router.delete("/:id", deletePersonagem);
router.put("/:id", updatePersonagens)

export default router;
import { Router } from "express";
import AddressController from "../controllers/AddressController";

const router = Router();

router.get("/", AddressController.index);
router.get("/:id", AddressController.show);
router.post("/", AddressController.create);
router.put("/:id", AddressController.update);
router.delete("/:id", AddressController.destroy);

export default router;
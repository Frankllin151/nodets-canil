import  { Router } from 'express';
import * as PageControllers from "../controllers/PageControllers.js";
import * as searchControllers from "../controllers/searchController.js";
const router = Router();

router.get("/", PageControllers.home)
router.get("/dogs", PageControllers.dogs);
router.get("/cats", PageControllers.cats);
router.get("/fishes", PageControllers.fishes);
export default router;
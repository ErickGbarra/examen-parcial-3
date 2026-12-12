import { Router } from "express";
import { BrandController } from "../controllers/brands.controller";
import { paginationValidator } from "../validators/pagination";
import { createBrandValidator } from "../validators/brand";
import { validate } from "../middlewares/validateData.ts";

export class BrandRoutes {
    static get router(): Router {
        const router = Router();
        const brandController = new BrandController();

        router.get('/', paginationValidator, validate, brandController.getBrands);
        router.post('/', createBrandValidator, validate, brandController.createBrand);

        return router;
    }
}
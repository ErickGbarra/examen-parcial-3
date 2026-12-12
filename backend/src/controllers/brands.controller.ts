import type { Request, Response } from "express";
import { Brand } from "../models";

export class BrandController {
    public async createBrand(req: Request, res: Response) {
        try {
            const brand = Brand.create(req.body);
            res.status(201).json({message: 'Product created'});
        } catch(err) {
            if(err instanceof Error) {
                return res.status(400).json({message: err.message});
            }
            return res.status(500).json({message: 'Internal error server'})
        }
    }

    public async getBrands(req: Request, res: Response) {
        try {
            const limit = Number(req.query.limit ?? 10);
            const page = Number(req.query.page ?? 1);

            const offset = (page - 1) * limit;
            const brands = await Brand.findAll({ limit, offset });
            const count = await Brand.count();

            res.status(200).json({
                data: brands,
                page,
                limit,
                count
            });
        } catch(err) {
            return res.status(500).json({message: 'Internal error server'})
        }
    }
}
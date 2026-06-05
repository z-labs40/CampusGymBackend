import { Request, Response } from 'express';
import { FacilityUseCases } from '../../application/use-cases/FacilityUseCases';
import { Logger } from '../../shared/logger';

export class FacilityController {
    private useCases = new FacilityUseCases();

    async getAll(req: Request, res: Response) {
        try {
            const facilities = await this.useCases.getAll();
            res.json({ success: true, data: facilities });
        } catch (error: any) {
            Logger.error(`[GET FACILITIES ERROR] ${error.message}`);
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async create(req: Request, res: Response) {
        try {
            const facility = await this.useCases.create(req.body);
            Logger.info(`Facility created: ${facility.name}`);
            res.status(201).json({ success: true, data: facility });
        } catch (error: any) {
            Logger.error(`[CREATE FACILITY ERROR] ${error.message}`);
            res.status(400).json({ success: false, message: error.message });
        }
    }

    async updateStatus(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const facility = await this.useCases.updateStatus(id as string, status);
            Logger.info(`Facility status updated: ${facility.name} to ${status}`);
            res.json({ success: true, data: facility });
        } catch (error: any) {
            Logger.error(`[UPDATE FACILITY ERROR] ${error.message}`);
            res.status(404).json({ success: false, message: error.message });
        }
    }
}

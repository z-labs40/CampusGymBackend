import { Request, Response } from 'express';
import { BookingUseCases } from '../../application/use-cases/BookingUseCases';
import { Logger } from '../../shared/logger';

export class BookingController {
    private useCases = new BookingUseCases();

    async create(req: Request, res: Response) {
        try {
            if (!req.user) throw new Error('Not authorized');
            const { facilityId, date, time } = req.body;
            const booking = await this.useCases.create(req.user.id, facilityId, date, time);
            Logger.info(`Booking created by ${req.user.email} for facility ${facilityId}`);
            res.status(201).json({ success: true, data: booking });
        } catch (error: any) {
            Logger.error(`[CREATE BOOKING ERROR] ${error.message}`);
            res.status(400).json({ success: false, message: error.message });
        }
    }

    async getMyBookings(req: Request, res: Response) {
        try {
            if (!req.user) throw new Error('Not authorized');
            const bookings = await this.useCases.getMyBookings(req.user.id);
            res.json({ success: true, data: bookings });
        } catch (error: any) {
            Logger.error(`[GET MY BOOKINGS ERROR] ${error.message}`);
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async getAllBookings(req: Request, res: Response) {
        try {
            const bookings = await this.useCases.getAllBookings();
            res.json({ success: true, data: bookings });
        } catch (error: any) {
            Logger.error(`[GET ALL BOOKINGS ERROR] ${error.message}`);
            res.status(500).json({ success: false, message: error.message });
        }
    }

    async updateStatus(req: Request, res: Response) {
        try {
            const { id } = req.params;
            const { status } = req.body;
            const booking = await this.useCases.updateStatus(id as string, status);
            Logger.info(`Booking status updated: ${id} to ${status}`);
            res.json({ success: true, data: booking });
        } catch (error: any) {
            Logger.error(`[UPDATE BOOKING ERROR] ${error.message}`);
            res.status(404).json({ success: false, message: error.message });
        }
    }
}

import { Request, Response } from 'express';
import { AuthUseCases } from '../../application/use-cases/AuthUseCases';
import { Logger } from '../../shared/logger';

export class AuthController {
    private useCases = new AuthUseCases();

    async register(req: Request, res: Response) {
        try {
            const result = await this.useCases.signup(req.body);
            Logger.info(`New user registered: ${req.body.email}`);
            res.status(201).json({ success: true, data: result });
        } catch (error: any) {
            Logger.error(`[REGISTER ERROR] ${error.message}`);
            const status = error.message === 'User already exists' ? 400 : 500;
            res.status(status).json({ success: false, message: error.message });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, password } = req.body;
            const result = await this.useCases.login(email, password);
            Logger.info(`User logged in: ${email}`);
            res.json({ success: true, data: result });
        } catch (error: any) {
            Logger.error(`[LOGIN ERROR] ${error.message}`);
            res.status(401).json({ success: false, message: error.message });
        }
    }

    async forgotPassword(req: Request, res: Response) {
        // In a real app, you'd send an email with a reset token here.
        Logger.info(`Forgot password requested for: ${req.body.email}`);
        res.json({ success: true, message: 'Password reset email sent (mock)' });
    }
}

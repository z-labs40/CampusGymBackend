import { Request, Response } from 'express';
import { UserUseCases } from '../../application/use-cases/UserUseCases';
import { Logger } from '../../shared/logger';

export class UserController {
    private useCases = new UserUseCases();

    async getMe(req: Request, res: Response) {
        try {
            if (!req.user) throw new Error('Not authorized');
            const user = await this.useCases.getMe(req.user.id);
            res.json({ success: true, data: user });
        } catch (error: any) {
            Logger.error(`[GET ME ERROR] ${error.message}`);
            res.status(404).json({ success: false, message: error.message });
        }
    }

    async updateMe(req: Request, res: Response) {
        try {
            if (!req.user) throw new Error('Not authorized');
            
            const updateData = { ...req.body };
            if (req.file) {
                updateData.avatarUri = req.file.path; // Cloudinary URL
            }

            const updatedUser = await this.useCases.updateMe(req.user.id, updateData);
            Logger.info(`User profile updated: ${updatedUser.email}`);
            res.json({ success: true, data: updatedUser });
        } catch (error: any) {
            Logger.error(`[UPDATE ME ERROR] ${error.message}`);
            res.status(400).json({ success: false, message: error.message });
        }
    }
}

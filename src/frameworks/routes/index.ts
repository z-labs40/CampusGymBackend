import { Express } from 'express';
import { AuthController } from '../../adapters/controllers/AuthController';
import { UserController } from '../../adapters/controllers/UserController';
import { FacilityController } from '../../adapters/controllers/FacilityController';
import { BookingController } from '../../adapters/controllers/BookingController';
import { authMiddleware, adminMiddleware } from '../middleware/auth';
import { validateRequest } from '../middleware/validate';
import { upload } from '../../config/cloudinary';
import {
    registerSchema,
    loginSchema,
    updateProfileSchema,
    createFacilitySchema,
    updateFacilityStatusSchema,
    createBookingSchema,
    updateBookingStatusSchema,
} from '../../shared/schemas';

export default function initRoutes(app: Express): void {
    const auth = new AuthController();
    const user = new UserController();
    const facility = new FacilityController();
    const booking = new BookingController();

    console.log('🛠️ Initializing CampusFit routes...');

    // ── Health ────────────────────────────────────────────────────────────────
    app.get('/api/health', (_req, res) => {
        res.json({ status: 'ok', timestamp: new Date().toISOString() });
    });

    // ── Auth ──────────────────────────────────────────────────────────────────
    app.post('/api/auth/register', validateRequest(registerSchema), (req, res) => auth.register(req, res));
    app.post('/api/auth/login', validateRequest(loginSchema), (req, res) => auth.login(req, res));
    app.post('/api/auth/forgot-password', (req, res) => auth.forgotPassword(req, res));

    // ── Users ─────────────────────────────────────────────────────────────────
    app.get('/api/users/me', authMiddleware, (req, res) => user.getMe(req, res));
    app.put(
        '/api/users/me',
        authMiddleware,
        upload.single('avatar'),
        validateRequest(updateProfileSchema),
        (req, res) => user.updateMe(req, res)
    );

    // ── Facilities ────────────────────────────────────────────────────────────
    app.get('/api/facilities', (req, res) => facility.getAll(req, res));
    app.post(
        '/api/facilities',
        authMiddleware,
        adminMiddleware,
        validateRequest(createFacilitySchema),
        (req, res) => facility.create(req, res)
    );
    app.put(
        '/api/facilities/:id/status',
        authMiddleware,
        adminMiddleware,
        validateRequest(updateFacilityStatusSchema),
        (req, res) => facility.updateStatus(req, res)
    );

    // ── Bookings ──────────────────────────────────────────────────────────────
    app.post(
        '/api/bookings',
        authMiddleware,
        validateRequest(createBookingSchema),
        (req, res) => booking.create(req, res)
    );
    app.get('/api/bookings/my-bookings', authMiddleware, (req, res) => booking.getMyBookings(req, res));
    app.get('/api/bookings', authMiddleware, adminMiddleware, (req, res) => booking.getAllBookings(req, res));
    app.put(
        '/api/bookings/:id/status',
        authMiddleware,
        adminMiddleware,
        validateRequest(updateBookingStatusSchema),
        (req, res) => booking.updateStatus(req, res)
    );
}

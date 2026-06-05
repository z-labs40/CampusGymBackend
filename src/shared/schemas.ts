import { z } from 'zod';
import { FacilityType, FacilityStatus, BookingStatus, UserRole } from './enums';

export const registerSchema = z.object({
    body: z.object({
        name: z.string().min(2, 'Name must be at least 2 characters'),
        email: z.string().email('Invalid email format'),
        password: z.string().min(6, 'Password must be at least 6 characters'),
        role: z.nativeEnum(UserRole).optional(),
        rollNumber: z.string().optional(),
    }),
});

export const loginSchema = z.object({
    body: z.object({
        email: z.string().email('Invalid email format'),
        password: z.string().min(1, 'Password is required'),
    }),
});

export const updateProfileSchema = z.object({
    body: z.object({
        name: z.string().min(2, 'Name must be at least 2 characters').optional(),
        rollNumber: z.string().optional(),
    }),
});

export const createFacilitySchema = z.object({
    body: z.object({
        name: z.string().min(2, 'Facility name is required'),
        type: z.nativeEnum(FacilityType),
        description: z.string().optional(),
    }),
});

export const updateFacilityStatusSchema = z.object({
    body: z.object({
        status: z.nativeEnum(FacilityStatus),
    }),
});

export const createBookingSchema = z.object({
    body: z.object({
        facilityId: z.string().uuid('Invalid facility ID'),
        date: z.string().refine((val) => !isNaN(Date.parse(val)), {
            message: 'Invalid date format (ISO String required)',
        }),
        time: z.string().min(1, 'Time slot is required'),
    }),
});

export const updateBookingStatusSchema = z.object({
    body: z.object({
        status: z.nativeEnum(BookingStatus),
    }),
});

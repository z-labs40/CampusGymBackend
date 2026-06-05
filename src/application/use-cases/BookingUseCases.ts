import { AppDataSource } from '../../infrastructure/database';
import { Booking } from '../../adapters/models/Booking';
import { Facility } from '../../adapters/models/Facility';
import { BookingStatus, FacilityStatus } from '../../shared/enums';

export class BookingUseCases {
    async create(studentId: string, facilityId: string, date: string, time: string) {
        const bookingRepository = AppDataSource.getRepository(Booking);
        const facilityRepository = AppDataSource.getRepository(Facility);

        const facility = await facilityRepository.findOne({ where: { id: facilityId } });
        if (!facility) {
            throw new Error('Facility not found');
        }

        if (facility.status === FacilityStatus.MAINTENANCE) {
            throw new Error('Facility is under maintenance');
        }

        const existingBooking = await bookingRepository.findOne({
            where: { facilityId, date, time, status: BookingStatus.APPROVED },
        });

        if (existingBooking) {
            throw new Error('Slot already booked');
        }

        const booking = bookingRepository.create({
            studentId,
            facilityId,
            date,
            time,
        });

        return await bookingRepository.save(booking);
    }

    async getMyBookings(studentId: string) {
        const bookingRepository = AppDataSource.getRepository(Booking);
        return await bookingRepository.find({
            where: { studentId },
            relations: { facility: true },
            order: { date: 'DESC' },
        });
    }

    async getAllBookings() {
        const bookingRepository = AppDataSource.getRepository(Booking);
        return await bookingRepository.find({
            relations: { student: true, facility: true },
            order: { createdAt: 'DESC' },
        });
    }

    async updateStatus(id: string, status: BookingStatus) {
        const bookingRepository = AppDataSource.getRepository(Booking);
        const booking = await bookingRepository.findOne({ where: { id } });

        if (!booking) {
            throw new Error('Booking not found');
        }

        booking.status = status;
        return await bookingRepository.save(booking);
    }
}

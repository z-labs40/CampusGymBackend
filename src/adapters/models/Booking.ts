import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { Facility } from './Facility';
import { BookingStatus } from '../../shared/enums';

@Entity('bookings')
export class Booking {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    studentId!: string;

    @ManyToOne(() => User, (user) => user.bookings)
    @JoinColumn({ name: 'studentId' })
    student!: User;

    @Column()
    facilityId!: string;

    @ManyToOne(() => Facility, (facility) => facility.bookings)
    @JoinColumn({ name: 'facilityId' })
    facility!: Facility;

    @Column({ type: 'date' })
    date!: string; // ISO String Date

    @Column()
    time!: string; // Time slot e.g., "10:00 AM - 11:00 AM"

    @Column({
        type: 'enum',
        enum: BookingStatus,
        default: BookingStatus.PENDING,
    })
    status!: BookingStatus;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Booking } from './Booking';
import { FacilityType, FacilityStatus } from '../../shared/enums';

@Entity('facilities')
export class Facility {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string;

    @Column({
        type: 'enum',
        enum: FacilityType,
    })
    type!: FacilityType;

    @Column({
        type: 'enum',
        enum: FacilityStatus,
        default: FacilityStatus.AVAILABLE,
    })
    status!: FacilityStatus;

    @Column({ type: 'text', nullable: true })
    description!: string;

    @OneToMany(() => Booking, (booking) => booking.facility)
    bookings!: Booking[];

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;
}

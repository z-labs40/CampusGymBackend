import { AppDataSource } from '../../infrastructure/database';
import { Facility } from '../../adapters/models/Facility';
import { FacilityStatus } from '../../shared/enums';

export class FacilityUseCases {
    async getAll() {
        const facilityRepository = AppDataSource.getRepository(Facility);
        return await facilityRepository.find();
    }

    async create(data: Partial<Facility>) {
        const facilityRepository = AppDataSource.getRepository(Facility);
        const facility = facilityRepository.create({
            name: data.name,
            type: data.type,
            description: data.description,
        });

        return await facilityRepository.save(facility);
    }

    async updateStatus(id: string, status: FacilityStatus) {
        const facilityRepository = AppDataSource.getRepository(Facility);
        const facility = await facilityRepository.findOne({ where: { id } });

        if (!facility) {
            throw new Error('Facility not found');
        }

        facility.status = status;
        return await facilityRepository.save(facility);
    }
}

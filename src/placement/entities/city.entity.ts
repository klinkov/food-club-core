import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Region } from './region.entity';

@Entity()
export class City {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @ManyToOne(
        () => Region,
        client => client.cities,
    )
    region: Region;

    @Column()
    regionId: number;
}


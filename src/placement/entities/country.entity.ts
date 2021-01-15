import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Region } from './region.entity'
import { Place } from '../../place/place.entity';

@Entity()
export class Country {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(
        () => Region,
        d => d.country,
    )
    regions: Region[];

    @OneToMany(
        () => Place,
        d => d.countries,
    )
    places: Region[];
}


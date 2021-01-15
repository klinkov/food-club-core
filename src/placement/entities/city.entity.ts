import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Region } from './region.entity';
import { Place } from './../../place/place.entity';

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

    @OneToMany(
        () => Place,
        c => c.cityId
    )
    places: Place[];
}


import { Entity, Column, ManyToOne, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Country } from './country.entity';
import { City } from './city.entity';
import { Place } from '../../place/place.entity';

@Entity()
export class Region {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    countryId: number;

    @ManyToOne(
        () => Country,
        c => c.regions,
    )
    country: Country;

    @OneToMany(
        () => City,
        notify => notify.region
    )
    cities: City[];

    @OneToMany(
        () => Place,
        pl => pl.region
    )
    places: Place[];
}


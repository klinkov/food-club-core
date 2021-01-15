import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Place } from '../place/place.entity';

@Entity()
export class PlaceType {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(
        () => Place,
        r => r.typeId
    )
    places: Place[];
}


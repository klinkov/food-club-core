import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Place } from '../place/place.entity';

@Entity()
export class Stock {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    title: string;

    @Column()
    description: string;

    @ManyToOne(
        () => Place,
        t => t.stocks
    )
    place: Place;

    @Column()
    placeId: number;

    @Column({ nullable: true})
    image: string;

    @Column()
    createdAt: Date;

    @Column({ nullable: true })
    endAt: Date;

    @Column()
    isActive: boolean;
}


import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Region } from './region.entity'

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
}


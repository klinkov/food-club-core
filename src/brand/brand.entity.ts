import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Manager } from 'src/manager/manager.entity';

@Entity()
export class Brand {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(
        () => Manager,
        man => man.brand
    )
    managers: Manager[];
}


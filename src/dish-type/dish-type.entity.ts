import { Entity, Column, PrimaryGeneratedColumn, OneToMany, ManyToOne } from 'typeorm';
import { Dish } from '../dish/dish.entity';
import { Brand } from '../brand/brand.entity';

@Entity()
export class DishType {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @OneToMany(
        () => Dish,
        d => d.type
    )
    dishes: Dish[];

    @Column({ nullable: true })
    brandId: number;

    @ManyToOne(
        () => Brand,
        d => d.dishTypes
    )
    brand: Brand;
}


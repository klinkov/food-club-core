import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, OneToMany } from 'typeorm';
import { Dish } from '../dish/dish.entity';
import { Place } from '../place/place.entity';

@Entity()
export class MenuCategory {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ nullable: true })
    placeId: number;

    @ManyToOne(
        () => Place,
        pl => pl.menuCategories,
    )
    place: Place;

    @Column({ nullable: true })
    parentId: number;

    @ManyToOne(
        () => MenuCategory,
        client => client.childCategories,
    )
    parent: MenuCategory;

    @OneToMany(
        () => MenuCategory,
        client => client.parent,
    )
    childCategories: MenuCategory[];

    @OneToMany(
        () => Dish,
        c => c.category,
    )
    dishes: Dish[];
}


import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Manager } from '../manager/manager.entity';
import { Place } from '../place/place.entity';
import { DishType } from '../dish-type/dish-type.entity';
import { DishTopping } from '../dish-topping/dish-topping.entity';
import { DishSauce } from 'src/dish-sauce/dish-sauce.entity';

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

    @OneToMany(
        () => Place,
        pl => pl.brand
    )
    places: Place[];

    @OneToMany(
        () => DishType,
        dt => dt.brand
    )
    dishTypes: DishType[];

    @OneToMany(
        () => DishTopping,
        c => c.place,
    )
    dishToppings: DishTopping[];

    @OneToMany(
        () => DishSauce,
        c => c.place,
    )
    dishSauces: DishSauce[];
}


import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Exclude } from 'class-transformer';
import { Brand } from 'src/brand/brand.entity';

@Entity()
export class Manager {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstName: string;

    @Column()
    lastName: string;

    @Column()
    phoneNumber: string;

    @Column()
    email: string;

    @Exclude()
    @Column()
    password: string;

    @Column({ nullable: true })
    brandId: number;

    @ManyToOne(
        () => Brand,
        client => client.managers,
    )
    brand: Brand;
}


import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { SEX } from './../core/constants';
import { Device } from 'src/device/device.entity';

@Entity()
export class Client {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ nullable: true })
    firstName: string;

    @Column({ nullable: true })
    lastName: string;

    @Column({ unique: true})
    phoneNumber: string;

    @Column({ nullable: true })
    isActive: boolean;

    @Column({ nullable: true, default: '' })
    refreshToken: string;

    @Column({ nullable: true, default: '' })
    email: string;

    @Column({ nullable: true, default: null })
    sex: SEX;

    @OneToMany(
        () => Device,
        d => d.client,
    )
    devices: Device[];
}


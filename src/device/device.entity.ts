import {
    Entity,
    ManyToOne,
    Column,
    PrimaryGeneratedColumn,
  } from 'typeorm';
import { Client } from '../client/client.entity';
  
  @Entity()
  export class Device {
    @PrimaryGeneratedColumn()
    id: number;
  
    @Column()
    pushToken: string;

    @Column()
    refreshToken: string;

    @Column()
    os: string;

    @Column()
    lastActiveAt: Date;

    @ManyToOne(
      () => Client,
      client => client.devices
    )
    client: Client;
    @Column()
    clientId: number;

    

  }
  
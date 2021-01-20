import { Client } from '../client/client.entity';
export declare class Device {
    id: number;
    pushToken: string;
    refreshToken: string;
    os: string;
    lastActiveAt: Date;
    client: Client;
    clientId: number;
}

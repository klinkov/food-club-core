import { SEX } from './../core/constants';
import { Device } from 'src/device/device.entity';
export declare class Client {
    id: number;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    isActive: boolean;
    refreshToken: string;
    email: string;
    sex: SEX;
    devices: Device[];
}

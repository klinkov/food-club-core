import { OS } from '../../core/constants';
export declare class CreateDeviceDto {
    clientId: number;
    pushToken: string;
    refreshToken: string;
    os: OS;
}

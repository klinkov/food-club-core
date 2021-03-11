import * as crypto from 'crypto';

export function getPasswordHash(password: string | undefined): string {
    return crypto.createHmac('sha256', String(password)).digest('hex')
}

export function getHash(data: any): string {
    return crypto.createHmac('sha256', String(data)).digest('hex')
}
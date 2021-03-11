import { Column, } from 'typeorm';
import { getHash } from '../utils';

export abstract class HashEntity {
    protected abstract getDataToHash(): Object;

    @Column({ nullable: true })
    protected hash: string;

    computeNewHash(): void {
        this.hash = getHash(this.getDataToHash());
    }

    getHash(): string {
        if (!this.hash) {
            this.computeNewHash();
        }
        return this.hash;
    }
}
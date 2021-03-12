export declare abstract class HashEntity {
    protected abstract getDataToHash(): Object;
    protected hash: string;
    computeNewHash(): void;
    getHash(): string;
}

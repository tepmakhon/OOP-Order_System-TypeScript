export class Payment {
    public status: string = "pending";
    public transactionId: string | null = null;
    public method: string | null = null;

    constructor(
        public readonly id: string,
        public readonly orderId: string,
        public readonly amount: number
    ) {}

    remarkSuccess(txId: string): void {
        this.status = "success";
        this.transactionId = txId;
    }

    remarkFail(): void {
        this.status = "fail";
    }

    changeMethod(method: string): void {
        this.method = method;
    }
}
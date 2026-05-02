export interface PaymentResult {
    success: boolean;
    transactionId: string;
    method: string;
}

export abstract class PaymentStrategy {
    abstract pay(amount: number): PaymentResult;
}
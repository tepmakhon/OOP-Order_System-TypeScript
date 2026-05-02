import { PaymentResult, PaymentStrategy } from './PaymentStrategy';

export class KHQRPayment extends PaymentStrategy {
    pay(amount: number): PaymentResult {
        console.log(`Paid $${amount} with KHQR`);
        return {
            success: true,
            transactionId: 'KHQR123456',
            method: 'KHQR'
        };
    }
}
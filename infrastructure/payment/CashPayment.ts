import { PaymentResult, PaymentStrategy } from './PaymentStrategy';

export class CashPayment extends PaymentStrategy {
    pay(amount: number): PaymentResult {
        console.log(`Paying $${amount} in cash`);
        return {
            success: true,
            transactionId: 'CASH123456',
            method: 'CASH'
        };
    }
}
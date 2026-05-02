import { PaymentResult, PaymentStrategy } from './PaymentStrategy';

export class CardPayment extends PaymentStrategy {
    pay(amount: number): PaymentResult {
        console.log(`Paying $${amount} with Card`);
        return {
            success: true,
            transactionId: 'CARD 123456',
            method: 'CARD'
        };
    }
}
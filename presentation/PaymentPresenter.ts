import { Payment } from "../domain/Payment";

export interface PaymentResponse {
    id: string;
    orderId: string;
    method: string | null;
    status: string;
    transactionId: string | null;
}

export class PaymentPresenter {
    static toResponse(payment: Payment): PaymentResponse {
        return {
            id: payment.id,
            orderId: payment.orderId,
            method: payment.method,
            status: payment.status,
            transactionId: payment.transactionId
        };
    }

    static toList(payments: Payment[]): PaymentResponse[] {
        return payments.map(payment => PaymentPresenter.toResponse(payment));
    }
}
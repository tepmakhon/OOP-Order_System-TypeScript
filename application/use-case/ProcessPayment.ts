import { Order } from "../../domain/Order";
import { Payment } from "../../domain/Payment";
import { PaymentFactory } from "../../infrastructure/payment/PaymentFactory";
import { PaymentRepository } from "../../infrastructure/repo/PaymentRepository";
import { Uuid } from "../../Uuid";

export class ProcessPayment {
    constructor(private paymentRepo: PaymentRepository) {}

    execute(order: Order, method: string): Payment {
        const payment = new Payment(Uuid.create(), order.id, order.getTotal());
        const strategy = PaymentFactory.create(method);
        const result = strategy.pay(payment.amount);

        payment.transactionId = result.transactionId;

        if (result.success) {
            payment.remarkSuccess(result.transactionId);
        } else {
            payment.remarkFail();
        }

        payment.changeMethod(result.method);

        this.paymentRepo.save(payment);
        return payment;
    }
}
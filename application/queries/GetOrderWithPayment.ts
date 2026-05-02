import { Order } from "../../domain/Order";
import { Payment } from "../../domain/Payment";
import { OrderRepository } from "../../infrastructure/repo/OrderRepository";
import { PaymentRepository } from "../../infrastructure/repo/PaymentRepository";

export interface OrderWithPaymentResult {
    order: Order;
    payments: Payment[];
}

export class GetOrderWithPayment {
    constructor(
        private orderRepo: OrderRepository,
        private paymentRepo: PaymentRepository
    ) {}

    execute(orderId: string): OrderWithPaymentResult {
        const order = this.orderRepo.findById(orderId);
        if (!order) {
            throw new Error("Order not found");
        }
        const payments = this.paymentRepo.findByOrderId(orderId);
        return {
            order,
            payments
        };
    }
}
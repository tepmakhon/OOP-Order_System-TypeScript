import { Payment } from "../../domain/Payment";

export class PaymentRepository {
    private db: Payment[] = [];

    save(payment: Payment): void {
        this.db.push(payment);
        console.log("Payment saved");
    }

    findAll(): Payment[] {
        return this.db;
    }

    findById(id: string): Payment | undefined {
        return this.db.find(payment => payment.id === id);
    }

    findByOrderId(orderId: string): Payment[] {
        return this.db.filter(payment => payment.orderId === orderId);
    }
}
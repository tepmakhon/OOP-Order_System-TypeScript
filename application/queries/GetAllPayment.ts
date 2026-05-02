import { Payment } from "../../domain/Payment";
import { PaymentRepository } from "../../infrastructure/repo/PaymentRepository";

export class GetAllPayments {
    constructor(private paymentRepo: PaymentRepository) {}

    execute(): Payment[] {
        return this.paymentRepo.findAll();
    }
}
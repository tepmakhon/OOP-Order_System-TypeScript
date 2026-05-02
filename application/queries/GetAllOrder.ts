import { Order } from "../../domain/Order";
import { OrderRepository } from "../../infrastructure/repo/OrderRepository";

export class GetAllOrders {
    constructor(private orderRepo: OrderRepository) {}

    execute(): Order[] {
        return this.orderRepo.findAll();
    }
}
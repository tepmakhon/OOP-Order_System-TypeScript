import { Order } from "../../domain/Order";
import { OrderRepository } from "../../infrastructure/repo/OrderRepository";
import { Uuid } from "../../Uuid";

export interface CreateOrderData {
    items: Array<{ name: string; price: number }>;
}

export class CreateOrder {
    constructor(private orderRepo: OrderRepository) {}

    execute(data: CreateOrderData): Order {
        const order = new Order(Uuid.create(), data.items);
        this.orderRepo.save(order);
        return order;
    }
}
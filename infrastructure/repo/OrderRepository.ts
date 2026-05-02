import { Order } from "../../domain/Order";

export class OrderRepository {
    private db: Order[] = [];

    save(order: Order): void {
        this.db.push(order);
        (globalThis as any).console.log("Order saved:");
    }

    findById(id: string): Order | undefined {
        return this.db.find(order => order.id === id);
    }

    findAll(): Order[] {
        return this.db;
    }
}
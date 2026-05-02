export interface OrderItem {
    name: string;
    price: number;
}

export class Order {
    constructor(
        public readonly id: string,
        public items: OrderItem[] = []
    ) {}

    getTotal(): number {
        return this.items.reduce((total, item) => total + item.price, 0);
    }
}
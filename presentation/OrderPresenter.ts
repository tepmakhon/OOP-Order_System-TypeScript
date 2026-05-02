import { Order, OrderItem } from "../domain/Order";

export interface OrderResponse {
  id: string;
  total: number;
  items: OrderItem[];
}

export class OrderPresenter {
  static toResponse(order: Order): OrderResponse {
    return {
      id: order.id,
      total: order.getTotal(),
      items: order.items.map((item) => ({
        name: item.name,
        price: item.price,
      })),
    };
  }

  static toList(orders: Order[]): OrderResponse[] {
    return orders.map((order) => OrderPresenter.toResponse(order));
  }
}

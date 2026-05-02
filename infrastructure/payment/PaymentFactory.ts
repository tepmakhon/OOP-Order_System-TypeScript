import { CashPayment } from "./CashPayment";
import { CardPayment } from "./CardPayment";
import { KHQRPayment } from "./KHQRPayment";
import { PaymentStrategy } from "./PaymentStrategy";

export class PaymentFactory {
  static create(method: string): PaymentStrategy {
    switch (method) {
      case "CASH":
        return new CashPayment();
      case "CARD":
        return new CardPayment();
      case "KHQR":
        return new KHQRPayment();
      default:
        throw new Error("Invalid payment method");
    }
  }
}
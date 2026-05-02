import { Payment } from "../domain/Payment";
import { OrderPresenter } from "./OrderPresenter";
import { PaymentPresenter } from "./PaymentPresenter";
import { Order} from "../domain/Order";

export class OrderWithPaymentPresenter {
    static toResponse(order: Order, payments: Payment[]) {
        return {
            order: OrderPresenter.toResponse(order),
            payments: PaymentPresenter.toList(payments)
        };
    }
}
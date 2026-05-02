import { CreateOrder } from "./application/use-case/CreateOrder";
import { ProcessPayment } from "./application/use-case/ProcessPayment";
import { GetAllOrders } from "./application/queries/GetAllOrder";
import { GetAllPayments } from "./application/queries/GetAllPayment";
import { GetOrderWithPayment } from "./application/queries/GetOrderWithPayment";
import { OrderRepository } from "./infrastructure/repo/OrderRepository";
import { PaymentRepository } from "./infrastructure/repo/PaymentRepository";
import { OrderPresenter } from "./presentation/OrderPresenter";
import { OrderWithPaymentPresenter } from "./presentation/OrderWithPaymentPresenter";


const orderRepo = new OrderRepository();

const paymentRepo = new PaymentRepository();

const createOrder = new CreateOrder(orderRepo);

const processPayment = new ProcessPayment(paymentRepo);

const getAllOrders = new GetAllOrders(orderRepo);
const getAllPayments = new GetAllPayments(paymentRepo);
const getOrderWithPayment = new GetOrderWithPayment(orderRepo, paymentRepo);
// create orders
const order1 = createOrder.execute({
    items: [{ name: "item1", price: 100 }]
});

const order2 = createOrder.execute({
    items: [{ name: "item2", price: 200 }]
});

// process payments
processPayment.execute(order1, "KHQR");
processPayment.execute(order2, "CASH");

// output
console.log("All Orders:");
console.log(JSON.stringify(OrderPresenter.toList(getAllOrders.execute()), null, 2));

console.log("All Payments:");
console.log(JSON.stringify(getAllPayments.execute(), null, 2));

const result = getOrderWithPayment.execute(order1.id);
console.log("Order with Payments:");
console.log(JSON.stringify(
    OrderWithPaymentPresenter.toResponse(result.order, result.payments),
    null,
    2
));
import comics from "../data/comics.json";
import { initialCustomers } from "../data/customers";
import OrdersPage from "../components/orders/OrdersPage";

export default function Home() {
  return (
    <main>
      <OrdersPage customers={initialCustomers} comics={comics} />
    </main>
  );
}

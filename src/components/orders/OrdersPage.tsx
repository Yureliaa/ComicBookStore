'use client';

import { useState } from 'react';
import { useOrders } from '../../hooks/useOrders';
import type { NewOrder, OrderComic, OrderCustomer } from '../../types/order';
import SummaryCards from '../SummaryCards';
import OrderDetails from './OrderDetails';
import OrderForm from './OrderForm';
import OrderList from './OrderList';
import './order.css';

interface Props {
  customers: OrderCustomer[];
  comics: OrderComic[];
}

type View = { name: 'list' } | { name: 'details'; orderId: number } | { name: 'new' };

export default function OrdersPage({ customers, comics }: Props) {
  const { orders, addOrder, updateStatus } = useOrders();
  const [view, setView] = useState<View>({ name: 'list' });

  const handleCreate = (data: NewOrder) => {
    addOrder(data);
    setView({ name: 'list' });
  };

  const goToList = () => setView({ name: 'list' });

  let content;
  if (view.name === 'new') {
    content = (
      <OrderForm customers={customers} comics={comics} onSubmit={handleCreate} onCancel={goToList} />
    );
  } else if (view.name === 'details' && orders.some((o) => o.id === view.orderId)) {
    const order = orders.find((o) => o.id === view.orderId)!;
    content = (
      <OrderDetails
        order={order}
        customers={customers}
        comics={comics}
        onStatusChange={updateStatus}
        onBack={goToList}
      />
    );
  } else {
    content = (
      <>
        <div className="orders-toolbar">
          <h2 id="orders-heading">Orders</h2>
          <button type="button" className="orders-btn" onClick={() => setView({ name: 'new' })}>
            New order
          </button>
        </div>
        <OrderList
          orders={orders}
          customers={customers}
          onStatusChange={updateStatus}
          onSelect={(orderId) => setView({ name: 'details', orderId })}
        />
      </>
    );
  }

  return (
    <>
      <SummaryCards comics={comics} customerCount={customers.length} orderCount={orders.length} />
      <div className="orders">{content}</div>
    </>
  );
}
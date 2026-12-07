"use client";

import { useState } from "react";
import type { Customer } from "../../types/customer";
import { initialCustomers } from "../../data/customers";
import CustomerList from "./CustomerList";
import CustomerForm from "./CustomerForm";

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [showForm, setShowForm] = useState(false);

  function handleAdd(data: Omit<Customer, "id">) {
    const nextId =
      customers.length > 0 ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
    setCustomers((prev) => [...prev, { id: nextId, ...data }]);
    setShowForm(false);
  }

  return (
    <div>
      {showForm ? (
        <CustomerForm onSave={handleAdd} onCancel={() => setShowForm(false)} />
      ) : (
        <button type="button" onClick={() => setShowForm(true)}>
          Add customer
        </button>
      )}
      <CustomerList customers={customers} />
    </div>
  );
}

export default CustomersPage;

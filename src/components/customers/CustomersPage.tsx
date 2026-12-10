"use client";

import { useState } from "react";
import type { Customer } from "../../types/customer";
import { initialCustomers } from "../../data/customers";
import CustomerList from "./CustomerList";
import CustomerForm from "./CustomerForm";

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [showForm, setShowForm] = useState(false);
  // Customer being edited, null when adding a new customer
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  function handleAdd(data: Omit<Customer, "id">) {
    const nextId =
      customers.length > 0 ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
    setCustomers((prev) => [...prev, { id: nextId, ...data }]);
    closeForm();
  }

  // Replaces the edited customer's data, keeps the same id
  function handleUpdate(data: Omit<Customer, "id">) {
    if (!editingCustomer) return;
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === editingCustomer.id ? { id: c.id, ...data } : c,
      ),
    );
    closeForm();
  }

  function openEdit(customer: Customer) {
    setEditingCustomer(customer);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingCustomer(null);
  }

  return (
    <div>
      {showForm ? (
        <CustomerForm
          // key makes React create a fresh form when switching customers
          key={editingCustomer?.id ?? "new"}
          initialCustomer={editingCustomer ?? undefined}
          onSave={editingCustomer ? handleUpdate : handleAdd}
          onCancel={closeForm}
        />
      ) : (
        <button type="button" onClick={() => setShowForm(true)}>
          Add customer
        </button>
      )}
      <CustomerList customers={customers} onEdit={openEdit} />
    </div>
  );
}

export default CustomersPage;

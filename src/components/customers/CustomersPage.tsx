"use client";

import { useState } from "react";
import type { Customer } from "../../types/customer";
import { initialCustomers } from "../../data/customers";
import {
  filterCustomers,
  type MembershipFilter,
} from "../../utils/customerFilters";
import CustomerList from "./CustomerList";
import CustomerForm from "./CustomerForm";
import ConfirmDialog from "./ConfirmDialog";
import CustomerSearch from "./CustomerSearch";

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [showForm, setShowForm] = useState(false);
  // Customer being edited, null when adding a new customer
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);
  // Customer waiting for delete confirmation, null when no dialog is open
  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(
    null,
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [membership, setMembership] = useState<MembershipFilter>("All");

  // Derived from state on every render, so no separate state is needed
  const visibleCustomers = filterCustomers(customers, searchTerm, membership);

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

  // Removes the customer after the user has confirmed
  function handleDeleteConfirmed() {
    if (!deletingCustomer) return;
    setCustomers((prev) => prev.filter((c) => c.id !== deletingCustomer.id));
    setDeletingCustomer(null);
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
      {deletingCustomer && (
        <ConfirmDialog
          title="Delete customer?"
          message={`Are you sure you want to remove ${deletingCustomer.name}?`}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setDeletingCustomer(null)}
        />
      )}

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

      <CustomerSearch
        searchTerm={searchTerm}
        membership={membership}
        resultCount={visibleCustomers.length}
        totalCount={customers.length}
        onSearchChange={setSearchTerm}
        onMembershipChange={setMembership}
      />

      <CustomerList
        customers={visibleCustomers}
        onEdit={openEdit}
        onDelete={setDeletingCustomer}
      />
    </div>
  );
}

export default CustomersPage;

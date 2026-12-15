"use client";

import { useState } from "react";
import type { Customer } from "../../types/customer";
import { initialCustomers } from "../../data/customers";
import comics from "../../data/comics.json";
import { initialOrders } from "../../data/initialOrders";
import {
  filterCustomers,
  type MembershipFilter,
} from "../../utils/customerFilters";
import CustomerList from "./CustomerList";
import CustomerForm from "./CustomerForm";
import ConfirmDialog from "./ConfirmDialog";
import CustomerSearch from "./CustomerSearch";
import CustomerDetails from "./CustomerDetails";
import SummaryCards from "../SummaryCards";
import "./customers.css";

function CustomersPage() {
  const [customers, setCustomers] = useState<Customer[]>(initialCustomers);
  const [showForm, setShowForm] = useState(false);

  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [deletingCustomer, setDeletingCustomer] = useState<Customer | null>(
    null,
  );

  const [viewingCustomer, setViewingCustomer] = useState<Customer | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [membership, setMembership] = useState<MembershipFilter>("All");

  const visibleCustomers = filterCustomers(customers, searchTerm, membership);

  function handleAdd(data: Omit<Customer, "id">) {
    const nextId =
      customers.length > 0 ? Math.max(...customers.map((c) => c.id)) + 1 : 1;
    setCustomers((prev) => [...prev, { id: nextId, ...data }]);
    closeForm();
  }

  function handleUpdate(data: Omit<Customer, "id">) {
    if (!editingCustomer) return;
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === editingCustomer.id ? { id: c.id, ...data } : c,
      ),
    );
    closeForm();
  }

  function handleDeleteConfirmed() {
    if (!deletingCustomer) return;
    setCustomers((prev) => prev.filter((c) => c.id !== deletingCustomer.id));
    setDeletingCustomer(null);
  }

  function openEdit(customer: Customer) {
    setViewingCustomer(null);
    setEditingCustomer(customer);
    setShowForm(true);
  }

  function closeForm() {
    setShowForm(false);
    setEditingCustomer(null);
  }

  if (viewingCustomer) {
    return (
      <>
        <SummaryCards comics={comics} customerCount={customers.length} orderCount={initialOrders.length} />
        <div className="customers">
          <CustomerDetails
            customer={viewingCustomer}
            onBack={() => setViewingCustomer(null)}
            onEdit={openEdit}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <SummaryCards comics={comics} customerCount={customers.length} orderCount={initialOrders.length} />
      <div className="customers">
      {deletingCustomer && (
        <ConfirmDialog
          title="Delete customer?"
          message={`Are you sure you want to remove ${deletingCustomer.name}?`}
          onConfirm={handleDeleteConfirmed}
          onCancel={() => setDeletingCustomer(null)}
        />
      )}

      <div className="customers-toolbar">
        <h2>Customer Management</h2>
        {!showForm && (
          <button
            type="button"
            className="customers-btn"
            onClick={() => setShowForm(true)}
          >
            Add customer
          </button>
        )}
      </div>

      {showForm && (
        <CustomerForm
          key={editingCustomer?.id ?? "new"}
          initialCustomer={editingCustomer ?? undefined}
          onSave={editingCustomer ? handleUpdate : handleAdd}
          onCancel={closeForm}
        />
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
        onView={setViewingCustomer}
        onEdit={openEdit}
        onDelete={setDeletingCustomer}
      />
      </div>
    </>
  );
}

export default CustomersPage;

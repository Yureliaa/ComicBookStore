"use client";

import { useEffect, useRef } from "react";
import type { Customer } from "../../types/customer";

interface CustomerDetailsProps {
  customer: Customer;
  onBack: () => void;
  onEdit: (customer: Customer) => void;
}

function CustomerDetails({ customer, onBack, onEdit }: CustomerDetailsProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section aria-labelledby="customer-details-heading">
      <h2 id="customer-details-heading" ref={headingRef} tabIndex={-1}>
        {customer.name}
      </h2>

      <dl className="customers-details">
        <dt>Customer ID</dt>
        <dd>{customer.id}</dd>

        <dt>Email</dt>
        <dd>
          <a href={`mailto:${customer.email}`}>{customer.email}</a>
        </dd>

        <dt>Phone</dt>
        <dd>
          <a href={`tel:${customer.phone}`}>{customer.phone}</a>
        </dd>

        <dt>Membership</dt>
        <dd>
          <span
            className={
              customer.membershipStatus === "Member"
                ? "customers-badge customers-badge--member"
                : "customers-badge customers-badge--non-member"
            }
          >
            {customer.membershipStatus}
          </span>
        </dd>
      </dl>

      <div className="customers-actions">
        <button
          type="button"
          className="customers-btn customers-btn--secondary"
          onClick={onBack}
        >
          Back to customer list
        </button>
        <button
          type="button"
          className="customers-btn"
          onClick={() => onEdit(customer)}
        >
          Edit customer
        </button>
      </div>
    </section>
  );
}

export default CustomerDetails;

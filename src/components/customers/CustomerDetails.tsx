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

      {/* Description list pairs each label with its value */}
      <dl>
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
        <dd>{customer.membershipStatus}</dd>
      </dl>

      <button type="button" onClick={onBack}>
        Back to customer list
      </button>
      <button type="button" onClick={() => onEdit(customer)}>
        Edit customer
      </button>
    </section>
  );
}

export default CustomerDetails;

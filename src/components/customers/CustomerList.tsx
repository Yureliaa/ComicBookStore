import type { Customer } from "../../types/customer";

interface CustomerListProps {
  customers: Customer[];
  onView?: (customer: Customer) => void;
  onEdit?: (customer: Customer) => void;
  onDelete?: (customer: Customer) => void;
}

function CustomerList({
  customers,
  onView,
  onEdit,
  onDelete,
}: CustomerListProps) {
  if (customers.length === 0) {
    return <p>No customers found.</p>;
  }

  return (
    <div className="customers-table-wrap">
      <table className="customers-table">
        <caption className="visually-hidden">List of customers</caption>
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Phone</th>
            <th scope="col">Membership</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((customer) => (
            <tr key={customer.id}>
              <td>{customer.name}</td>
              <td>{customer.email}</td>
              <td>{customer.phone}</td>
              <td>
                <span
                  className={
                    customer.membershipStatus === "Member"
                      ? "customers-badge customers-badge--member"
                      : "customers-badge customers-badge--non-member"
                  }
                >
                  {customer.membershipStatus}
                </span>
              </td>
              <td>
                <div className="customers-row-actions">
                  {/* aria-label tells screen readers which customer the button affects */}
                  <button
                    type="button"
                    className="customers-btn customers-btn--secondary customers-btn--small"
                    onClick={() => onView?.(customer)}
                    aria-label={`View ${customer.name}`}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    className="customers-btn customers-btn--secondary customers-btn--small"
                    onClick={() => onEdit?.(customer)}
                    aria-label={`Edit ${customer.name}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="customers-btn customers-btn--danger customers-btn--small"
                    onClick={() => onDelete?.(customer)}
                    aria-label={`Delete ${customer.name}`}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CustomerList;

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
  return (
    <section aria-labelledby="customers-heading">
      <h2 id="customers-heading">Customer Management</h2>
      <p>
        <strong>{customers.length}</strong> total customers
      </p>

      {customers.length === 0 ? (
        <p>No customers found.</p>
      ) : (
        <table>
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
                <td>{customer.membershipStatus}</td>
                <td>
                  {/* aria-label tells screen readers which customer the button affects */}
                  <button
                    type="button"
                    onClick={() => onView?.(customer)}
                    aria-label={`View ${customer.name}`}
                  >
                    View
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit?.(customer)}
                    aria-label={`Edit ${customer.name}`}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete?.(customer)}
                    aria-label={`Delete ${customer.name}`}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
}

export default CustomerList;

import type { Customer } from "../types/customer";

export type MembershipFilter = "All" | Customer["membershipStatus"];

export function filterCustomers(
  customers: Customer[],
  searchTerm: string,
  membership: MembershipFilter,
): Customer[] {
  const term = searchTerm.trim().toLowerCase();
  return customers.filter((customer) => {
    const matchesSearch =
      term === "" ||
      customer.name.toLowerCase().includes(term) ||
      customer.email.toLowerCase().includes(term);
    const matchesMembership =
      membership === "All" || customer.membershipStatus === membership;
    return matchesSearch && matchesMembership;
  });
}

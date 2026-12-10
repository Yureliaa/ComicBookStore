"use client";

import type { MembershipFilter } from "../../utils/customerFilters";

interface CustomerSearchProps {
  searchTerm: string;
  membership: MembershipFilter;
  resultCount: number;
  totalCount: number;
  onSearchChange: (value: string) => void;
  onMembershipChange: (value: MembershipFilter) => void;
}

const filterOptions: { value: MembershipFilter; label: string }[] = [
  { value: "All", label: "All" },
  { value: "Member", label: "Members" },
  { value: "Non-member", label: "Non-members" },
];

function CustomerSearch({
  searchTerm,
  membership,
  resultCount,
  totalCount,
  onSearchChange,
  onMembershipChange,
}: CustomerSearchProps) {
  return (
    <div role="search" className="customers-search">
      <label htmlFor="customer-search">Search customers</label>
      <input
        id="customer-search"
        type="search"
        placeholder="Search by name or email..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <div
        role="group"
        aria-label="Filter by membership"
        className="customers-filters"
      >
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className="customers-btn customers-btn--secondary customers-btn--small"
            aria-pressed={membership === option.value}
            onClick={() => onMembershipChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="customers-count">
        Showing {resultCount} of {totalCount} customers
      </p>
    </div>
  );
}

export default CustomerSearch;

"use client";

import { useState } from "react";
import type { Customer } from "../../types/customer";

type CustomerFormData = Omit<Customer, "id">;

type FormErrors = Partial<Record<keyof CustomerFormData, string>>;

interface CustomerFormProps {
  initialCustomer?: Customer;
  onSave: (data: CustomerFormData) => void;
  onCancel: () => void;
}

const emptyForm: CustomerFormData = {
  name: "",
  email: "",
  phone: "",
  membershipStatus: "Non-member",
};

function validate(data: CustomerFormData): FormErrors {
  const errors: FormErrors = {};
  if (data.name.trim() === "") {
    errors.name = "Name is required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Enter a valid email address, e.g. name@example.com.";
  }
  if (data.phone.trim() === "") {
    errors.phone = "Phone number is required.";
  }
  return errors;
}

function CustomerForm({
  initialCustomer,
  onSave,
  onCancel,
}: CustomerFormProps) {
  const [formData, setFormData] = useState<CustomerFormData>(
    initialCustomer
      ? {
          name: initialCustomer.name,
          email: initialCustomer.email,
          phone: initialCustomer.phone,
          membershipStatus: initialCustomer.membershipStatus,
        }
      : emptyForm,
  );
  const [errors, setErrors] = useState<FormErrors>({});

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // prevent page reload
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSave(formData);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="customers-form">
      <h2>{initialCustomer ? "Edit customer" : "Add customer"}</h2>

      <div className="customers-field">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "name-error" : undefined}
        />
        {errors.name && (
          <p id="name-error" role="alert" className="customers-error">
            {errors.name}
          </p>
        )}
      </div>

      <div className="customers-field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "email-error" : undefined}
        />
        {errors.email && (
          <p id="email-error" role="alert" className="customers-error">
            {errors.email}
          </p>
        )}
      </div>

      <div className="customers-field">
        <label htmlFor="phone">Phone</label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
        />
        {errors.phone && (
          <p id="phone-error" role="alert" className="customers-error">
            {errors.phone}
          </p>
        )}
      </div>

      <div className="customers-field">
        <label htmlFor="membershipStatus">Membership</label>
        <select
          id="membershipStatus"
          name="membershipStatus"
          value={formData.membershipStatus}
          onChange={handleChange}
        >
          <option value="Member">Member</option>
          <option value="Non-member">Non-member</option>
        </select>
      </div>

      <div className="customers-actions">
        <button type="submit" className="customers-btn">
          Save
        </button>
        <button
          type="button"
          className="customers-btn customers-btn--secondary"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default CustomerForm;

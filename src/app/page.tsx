"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import comics from "../data/comics.json";
import { initialCustomers } from "../data/customers";
import OrdersPage from "../components/orders/OrdersPage";
import CustomersPage from "../components/customers/CustomersPage";

function HomeContent() {
  const searchParams = useSearchParams();
  const view = searchParams.get("view");
  return (
    <main>
      {view === "customers" ? (
        <CustomersPage />
      ) : (
        <OrdersPage customers={initialCustomers} comics={comics} />
      )}
    </main>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<main aria-busy="true">Loading view…</main>}>
      <HomeContent />
    </Suspense>
  );
}

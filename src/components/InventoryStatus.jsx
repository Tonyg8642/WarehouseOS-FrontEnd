import React from "react";

const InventoryStatus = () => {
  const statuses = [
    { label: "In Stock", count: 124, color: "bg-emerald-100 text-emerald-700" },
    { label: "Low Stock", count: 12, color: "bg-amber-100 text-amber-700" },
    { label: "Out of Stock", count: 0, color: "bg-rose-100 text-rose-700" },
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">
            Inventory Status
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            Stock health
          </h2>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {statuses.map((status) => (
          <div
            key={status.label}
            className="rounded-3xl border border-slate-200 p-4"
          >
            <div
              className={`inline-flex rounded-full px-3 py-1 text-sm font-semibold ${status.color}`}
            >
              {status.label}
            </div>
            <p className="mt-4 text-3xl font-semibold text-slate-900">
              {status.count}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InventoryStatus;

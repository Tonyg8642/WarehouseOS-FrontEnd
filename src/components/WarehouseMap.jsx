import React from "react";

const WarehouseMap = ({ highlightedZone }) => {
  const zones = [
    { id: "A1", label: "Aisle 1" },
    { id: "A2", label: "Aisle 2" },
    { id: "A3", label: "Aisle 3" },
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-sky-600">
            Warehouse Layout
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            Tustin Warehouse
          </h2>
        </div>
        <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-medium text-sky-800">
          Entrance
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {zones.map((zone) => {
          const isActive = highlightedZone === zone.id;
          return (
            <div
              key={zone.id}
              className={`rounded-2xl border p-5 text-center transition ${isActive ? "border-rose-500 bg-rose-50 shadow-lg" : "border-slate-200 bg-slate-50"}`}
            >
              <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                {zone.label}
              </p>
              <p className="mt-3 text-2xl font-semibold text-slate-900">
                {zone.id}
              </p>
              {isActive && (
                <p className="mt-2 text-sm text-rose-600">Item Here</p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-6 rounded-2xl bg-slate-950 p-5 text-white">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
          Navigation hint
        </p>
        <p className="mt-2 text-base leading-6">
          Clicking an item highlights exactly where it is in the warehouse
          layout.
        </p>
      </div>
    </section>
  );
};

export default WarehouseMap;

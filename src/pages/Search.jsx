import { useEffect, useState } from "react";
import { fetchInventory } from "../services/api";
import { inventory as localInventory } from "../data/inventory";

export default function Search() {
  const [nameQuery, setNameQuery] = useState("");
  const [itemNumberQuery, setItemNumberQuery] = useState("");
  const [items, setItems] = useState(localInventory);
  const [loading, setLoading] = useState(false);
  const [apiAvailable, setApiAvailable] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    fetchInventory({
      name: nameQuery,
      itemNumber: itemNumberQuery,
    })
      .then((data) => {
        if (!cancelled) {
          const mergedData = data.map((apiItem) => {
            const localItem = localInventory.find(
              (item) => String(item.itemNumber) === String(apiItem.itemNumber),
            );

            return {
              ...apiItem,
              id: apiItem._id || apiItem.id || apiItem.itemNumber,
              image: localItem?.image,
            };
          });

          setItems(mergedData);
          setApiAvailable(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setApiAvailable(false);

          const filtered = localInventory.filter((item) => {
            const q = nameQuery.toLowerCase();

            const nameMatch =
              nameQuery.trim() === "" ||
              item.name.toLowerCase().includes(q) ||
              item.department.toLowerCase().includes(q) ||
              item.brand.toLowerCase().includes(q);

            const numberMatch =
              itemNumberQuery.trim() === "" ||
              String(item.itemNumber).includes(itemNumberQuery);

            return nameMatch && numberMatch;
          });

          setItems(filtered);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [nameQuery, itemNumberQuery]);

  return (
    <div>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>
        Inventory Search
      </h1>

      <p style={{ marginBottom: "16px", color: "#475569" }}>
        Search by item name, department, brand, or item number.
      </p>

      <div className="flex items-center gap-4" style={{ marginBottom: 12 }}>
        <input
          type="text"
          placeholder="Item name, department, brand..."
          value={nameQuery}
          onChange={(e) => setNameQuery(e.target.value)}
          className="flex-1 rounded-lg border border-gray-300 px-4 py-3"
        />

        <input
          type="text"
          placeholder="Item #..."
          value={itemNumberQuery}
          onChange={(e) => setItemNumberQuery(e.target.value)}
          className="w-48 rounded-lg border border-gray-300 px-4 py-3"
        />
      </div>

      <div style={{ marginBottom: 16, fontSize: 13, color: "#64748b" }}>
        {loading && "Loading..."}
        {!loading && !apiAvailable && "⚠️ API offline — showing local data"}
        {!loading &&
          apiAvailable &&
          `${items.length} item${items.length === 1 ? "" : "s"} found`}
      </div>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "separate",
            borderSpacing: "0 10px",
            minWidth: 840,
          }}
        >
          <thead>
            <tr>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>Image</th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>Item</th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>
                Department
              </th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>
                Item #
              </th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>Price</th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>Qty</th>
              <th style={{ textAlign: "left", padding: "10px 12px" }}>
                Location
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr
                key={item.id || item._id || item.itemNumber}
                style={{
                  background: "#fff",
                  boxShadow: "0 1px 2px rgba(0,0,0,0.06)",
                }}
              >
                <td style={{ padding: "12px" }}>
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{
                      width: "70px",
                      height: "70px",
                      objectFit: "cover",
                      borderRadius: "10px",
                      border: "1px solid #e5e7eb",
                    }}
                  />
                </td>

                <td style={{ padding: "12px" }}>{item.name}</td>
                <td style={{ padding: "12px" }}>{item.department}</td>
                <td style={{ padding: "12px" }}>{item.itemNumber}</td>
                <td style={{ padding: "12px" }}>
                  ${Number(item.price).toFixed(2)}
                </td>
                <td style={{ padding: "12px" }}>{item.quantity}</td>
                <td style={{ padding: "12px" }}>
                  {item.warehouse} • {item.aisle} / {item.bay}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

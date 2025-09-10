import React, { useEffect, useState } from "react";
import { fetchStock, addStock, reserveStock } from "../api";

const ITEMS_PER_PAGE = 5;

export default function StockPage() {
  const [stock, setStock] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [productId, setProductId] = useState("P123");
  const [qty, setQty] = useState(5);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [error, setError] = useState("");

  const loadStock = async () => {
  try {
    const data = await fetchStock();
    console.log("✅ Stock Data:", data); // ADD THIS LINE
    setStock(data);
    setFiltered(data);
    setError("");
  } catch (err) {
    setError("❌ Backend not reachable");
  }
};


  useEffect(() => {
    loadStock();
  }, []);

  useEffect(() => {
    const filteredData = stock.filter((item) =>
      (item.productId || '').toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(filteredData);
    setCurrentPage(1); // Reset to first page on search
  }, [searchTerm, stock]);

  const handleAdd = async () => {
    alert(await addStock(productId, qty));
    loadStock();
  };

  const handleReserve = async () => {
    alert(await reserveStock(productId, qty));
    loadStock();
  };

  const handleEdit = (id) => {
    alert(`✏️ Edit clicked for Product ID: ${id}`);
    // TODO: Open modal or inline edit
  };

  const handleDelete = (id) => {
    alert(`🗑️ Delete clicked for Product ID: ${id}`);
    // TODO: Call delete API
  };

  // Pagination logic
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  const paginatedData = filtered.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-4">📦 Stock Manager</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <input
          type="text"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          className="border p-2 rounded"
          placeholder="Product ID"
        />
        <input
          type="number"
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          className="border p-2 rounded"
          placeholder="Quantity"
        />
        <button onClick={handleAdd} className="bg-blue-600 text-white py-2 px-4 rounded">
          ➕ Add Stock
        </button>
        <button onClick={handleReserve} className="bg-gray-300 py-2 px-4 rounded">
          🏷️ Reserve Stock
        </button>
      </div>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="🔍 Search by Product ID"
        className="border p-2 rounded w-full mb-4"
      />

      {error && <p className="text-red-600">{error}</p>}

      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="min-w-full divide-y divide-gray-200 text-sm text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-4 py-2">Product ID</th>
              <th className="px-4 py-2">Available Qty</th>
              <th className="px-4 py-2">Reserved Qty</th>
              <th className="px-4 py-2 text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {paginatedData.length > 0 ? (
              paginatedData.map((item) => (
                <tr key={item.productId} className="hover:bg-gray-50">
                  <td className="px-4 py-2">{item.productId}</td>
                  <td className="px-4 py-2">{item.availableQty}</td>
                  <td className="px-4 py-2">{item.reservedQty}</td>
                  <td className="px-4 py-2 text-center space-x-2">
                    <button
                      onClick={() => handleEdit(item.productId)}
                      className="text-blue-500 hover:underline"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(item.productId)}
                      className="text-red-500 hover:underline"
                    >
                      🗑️ Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="px-4 py-4 text-center text-gray-500">
                  {searchTerm
                    ? 'No results found.'
                    : 'No items in stock. Use the form above to add stock.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex justify-center items-center mt-4 space-x-2">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          ◀ Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
          className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
        >
          Next ▶
        </button>
      </div>
    </div>
  );      
}

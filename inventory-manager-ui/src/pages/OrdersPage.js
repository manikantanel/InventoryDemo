import React, { useState } from "react";

const OrdersPage = () => {
  const [orders, setOrders] = useState([
    {
      id: "ORD001",
      customer: "Acme Corp",
      product: "Widget A",
      quantity: 10,
      status: "Shipped",
    },
    {
      id: "ORD002",
      customer: "Globex Inc",
      product: "Widget B",
      quantity: 5,
      status: "Processing",
    },
    {
      id: "ORD003",
      customer: "Soylent Corp",
      product: "Widget C",
      quantity: 12,
      status: "Pending",
    },
  ]);

  const [customer, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const addOrder = (e) => {
    e.preventDefault();
    if (!customer || !product || quantity <= 0) return;
    const id = `ORD${(orders.length + 1).toString().padStart(3, "0")}`;
    const newOrder = { id, customer, product, quantity: Number(quantity), status: "Pending" };
    setOrders([newOrder, ...orders]);
    setCustomer("");
    setProduct("");
    setQuantity(1);
  };

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">📦 Orders Management</h1>

      {/* Create Order */}
      <form onSubmit={addOrder} className="bg-white p-6 rounded-lg shadow-md mb-6 grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-sm">Customer</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={customer} onChange={(e) => setCustomer(e.target.value)} placeholder="Acme Corp" required />
        </div>
        <div>
          <label className="block text-sm">Product</label>
          <input className="mt-1 w-full border rounded px-3 py-2" value={product} onChange={(e) => setProduct(e.target.value)} placeholder="Widget A" required />
        </div>
        <div>
          <label className="block text-sm">Quantity</label>
          <input type="number" min="1" className="mt-1 w-full border rounded px-3 py-2" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
        </div>
        <div className="flex items-end">
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Add Order</button>
        </div>
      </form>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-medium text-gray-700 mb-1">Total Orders</h2>
          <p className="text-2xl font-bold text-indigo-600">{orders.length}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-medium text-gray-700 mb-1">Shipped</h2>
          <p className="text-2xl font-bold text-green-600">
            {orders.filter((o) => o.status === "Shipped").length}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-lg font-medium text-gray-700 mb-1">Pending</h2>
          <p className="text-2xl font-bold text-red-600">
            {orders.filter((o) => o.status === "Pending").length}
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white p-6 rounded-lg shadow-md overflow-auto">
        <h2 className="text-xl font-semibold mb-4">📋 Order List</h2>
        <table className="w-full table-auto text-left border border-gray-200">
          <thead className="bg-gray-200">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Product</th>
              <th className="p-3">Quantity</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t hover:bg-gray-50">
                <td className="p-3">{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.product}</td>
                <td className="p-3">{order.quantity}</td>
                <td className="p-3">
                  <span
                    className={`px-2 py-1 rounded text-sm ${
                      order.status === "Shipped"
                        ? "bg-green-100 text-green-700"
                        : order.status === "Processing"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;

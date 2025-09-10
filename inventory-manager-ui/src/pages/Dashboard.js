import React, { useEffect, useState } from 'react';
import { fetchStock } from '../api';
import { Pie, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  BarElement,
} from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const Dashboard = () => {
  const [stock, setStock] = useState([]);

  useEffect(() => {
    const loadStock = async () => {
      try {
        const data = await fetchStock();
        setStock(data);
      } catch (error) {
        console.error('Error fetching stock:', error);
      }
    };
    loadStock();
  }, []);

  // Updated logic
  const totalQuantity = stock.reduce(
    (sum, item) => sum + (item.availableQty || 0) + (item.reservedQty || 0),
    0
  );
  const lowStockCount = stock.filter((item) => item.availableQty < 10).length;

  const pieData = {
    labels: stock.map((item) => item.productId),
    datasets: [
      {
        label: 'Available Qty',
        data: stock.map((item) => item.availableQty),
        backgroundColor: [
          '#4F46E5', '#10B981', '#EF4444', '#F59E0B', '#6366F1', '#EC4899', '#22D3EE',
        ],
        borderWidth: 1,
      },
    ],
  };

  const barData = {
    labels: stock.map((item) => item.productId),
    datasets: [
      {
        label: 'Available Qty',
        data: stock.map((item) => item.availableQty),
        backgroundColor: '#4F46E5',
      },
    ],
  };

  return (
    <div className="p-8 bg-[#f8f9fb] min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">📊 Dashboard</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500">Total Products</p>
          <p className="text-2xl font-semibold text-blue-600">{stock.length}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500">Total Quantity</p>
          <p className="text-2xl font-semibold text-green-600">{totalQuantity}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500">Low Stock Items</p>
          <p className="text-2xl font-semibold text-red-500">{lowStockCount}</p>
        </div>
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
          <p className="text-sm text-gray-500">Last Updated</p>
          <p className="text-md font-medium text-gray-800">{new Date().toLocaleDateString()}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">📈 Stock by Product (Bar)</h2>
          <Bar data={barData} />
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">🧩 Stock Distribution (Pie)</h2>
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

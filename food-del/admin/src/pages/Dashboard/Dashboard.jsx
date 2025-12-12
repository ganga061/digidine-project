// admin/src/pages/Dashboard/Dashboard.jsx
import React, { useEffect, useState } from "react";
import "./Dashboard.css";
import axios from "axios";
import { url, currency } from "../../assets/assets";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer,
  BarChart, Bar
} from "recharts";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [overview, setOverview] = useState(null);
  const [dailySales, setDailySales] = useState([]);
  const [categoryData, setCategoryData] = useState([]);
  const [topItems, setTopItems] = useState([]);

  const fetchOverview = async () => {
    try {
      const res = await axios.get(`${url}/api/admin/analytics/overview`);
      if (res.data.success) setOverview(res.data.data);
    } catch (err) {
      toast.error("Failed to load overview");
    }
  };

  const fetchDailySales = async () => {
    try {
      const res = await axios.get(`${url}/api/admin/analytics/daily-sales`);
      if (res.data.success) setDailySales(res.data.data);
    } catch (err) {
      toast.error("Failed to load daily sales");
    }
  };

  const fetchCategoryData = async () => {
    try {
      const res = await axios.get(`${url}/api/admin/analytics/category`);
      if (res.data.success) setCategoryData(res.data.data);
    } catch (err) {
      toast.error("Failed to load category data");
    }
  };

  const fetchTopItems = async () => {
    try {
      const res = await axios.get(`${url}/api/admin/analytics/top-items`);
      if (res.data.success) setTopItems(res.data.data);
    } catch (err) {
      toast.error("Failed to load top items");
    }
  };

  useEffect(() => {
    fetchOverview();
    fetchDailySales();
    fetchCategoryData();
    fetchTopItems();
  }, []);

  return (
    <div className="dashboard">
      <h2>Admin Dashboard</h2>

      {/* Summary cards */}
      <div className="dashboard-cards">
        <div className="dashboard-card">
          <p>Total Orders</p>
          <h3>{overview?.totalOrders ?? "--"}</h3>
        </div>

        <div className="dashboard-card">
          <p>Today's Orders</p>
          <h3>{overview?.todayOrders ?? "--"}</h3>
        </div>

        <div className="dashboard-card">
          <p>Total Revenue</p>
          <h3>{currency}{overview?.totalRevenue ?? "--"}</h3>
        </div>

        <div className="dashboard-card">
          <p>Delivered</p>
          <h3>{overview?.delivered ?? "--"}</h3>
        </div>

        <div className="dashboard-card">
          <p>Cancelled</p>
          <h3>{overview?.cancelled ?? "--"}</h3>
        </div>

        <div className="dashboard-card">
          <p>Processing</p>
          <h3>{overview?.processing ?? "--"}</h3>
        </div>
      </div>

      {/* Charts Section */}
      <div className="dashboard-charts">
        <div className="chart-box">
          <h4>Daily Sales</h4>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={dailySales}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="total" stroke="#ff4b2b" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-box">
          <h4>Category-wise Orders</h4>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={categoryData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="category" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" barSize={40} fill="#ff4b2b" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Items Table */}
      <div className="top-items-section">
        <h4>Top Selling Items</h4>

        <div className="top-items-table">
          <div className="table-header">
            <p>Item</p>
            <p>Name</p>
            <p>Qty Sold</p>
            <p>Revenue</p>
          </div>

          {topItems.map((item, i) => (
            <div className="table-row" key={i}>
              <img src={`${url}/images/${item.image}`} alt="" />
              <p>{item.name}</p>
              <p>{item.quantity}</p>
              <p>{currency}{item.revenue}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

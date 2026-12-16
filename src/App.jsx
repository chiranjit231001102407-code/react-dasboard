
import React, { useMemo, useState } from "react";

import { Box, Typography, Grid } from "@mui/material";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import Filters from "./components/Filters";
import RevenueChart from "./components/RevenueChart";
import OrderStatusChart from "./components/OrderStatusChart";
import RecentOrders from "./components/RecentOrders";

import { orders } from "./data/orders";

import "./App.css";

function App() {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  // Filter orders
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const categoryMatch =
        category === "All" || order.category === category;

      const statusMatch =
        status === "All" || order.status === status;

      const startDateMatch =
        !startDate || order.date >= startDate;

      const endDateMatch =
        !endDate || order.date <= endDate;

      return (
        categoryMatch &&
        statusMatch &&
        startDateMatch &&
        endDateMatch
      );
    });
  }, [category, status, startDate, endDate]);

  // Calculate dashboard values
  const revenue = filteredOrders
    .filter((order) => order.status === "Completed")
    .reduce((total, order) => total + order.amount, 0);

  const sales = filteredOrders.filter(
    (order) => order.status === "Completed"
  ).length;

  const totalOrders = filteredOrders.length;

  const customers = new Set(
    filteredOrders.map((order) => order.customer)
  ).size;

  // Reset all filters
  const resetFilters = () => {
    setCategory("All");
    setStatus("All");
    setStartDate("");
    setEndDate("");
  };

  return (
    <Box className="dashboard">

      <Navbar />

      <Box className="dashboard-content">

        {/* Page heading */}
        <Box className="page-heading">
          <Typography variant="h4" fontWeight="bold">
            Dashboard
          </Typography>

          <Typography color="text.secondary">
            Welcome back! Here's your business overview.
          </Typography>
        </Box>

        {/* Filters */}
        <Filters
          category={category}
          setCategory={setCategory}
          status={status}
          setStatus={setStatus}
          startDate={startDate}
          setStartDate={setStartDate}
          endDate={endDate}
          setEndDate={setEndDate}
          resetFilters={resetFilters}
        />

        {/* Summary widgets */}
        <Box sx={{ mt: 3 }}>
          <SummaryCards
            revenue={revenue}
            sales={sales}
            orders={totalOrders}
            customers={customers}
          />
        </Box>

        {/* Charts */}
        <Grid container spacing={3} sx={{ mt: 1 }}>
          <Grid item xs={12} md={8}>
            <RevenueChart />
          </Grid>

          <Grid item xs={12} md={4}>
            <OrderStatusChart orders={filteredOrders} />
          </Grid>
        </Grid>

        {/* Recent orders */}
        <RecentOrders orders={filteredOrders} />

        {/* Footer */}
        <Typography className="footer">
          © 2026 Order Management Dashboard | React + Material UI + Recharts
        </Typography>

      </Box>
    </Box>
  );
}

export default App;

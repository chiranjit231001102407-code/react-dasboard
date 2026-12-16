
import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import { trendData } from "../data/orders";

function RevenueChart() {
  return (
    <Card className="chart-card">
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Revenue / Sales Trend
        </Typography>

        <Box sx={{ width: "100%", height: 330 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="revenue" />
              <YAxis yAxisId="sales" orientation="right" />
              <Tooltip />
              <Legend />

              <Line
                yAxisId="revenue"
                type="monotone"
                dataKey="revenue"
                name="Revenue (₹)"
                stroke="#2563eb"
                strokeWidth={3}
                activeDot={{ r: 7 }}
              />

              <Line
                yAxisId="sales"
                type="monotone"
                dataKey="sales"
                name="Sales"
                stroke="#16a34a"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default RevenueChart;

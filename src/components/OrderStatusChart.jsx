
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";

import {
  Card,
  CardContent,
  Typography,
  Box
} from "@mui/material";

import { statusColors } from "../data/orders";

function OrderStatusChart({ orders }) {
  const statuses = ["Completed", "Processing", "Pending", "Cancelled"];

  const pieData = statuses.map((status) => ({
    name: status,
    value: orders.filter((order) => order.status === status).length
  }));

  return (
    <Card className="chart-card">
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Order Status
        </Typography>

        <Box sx={{ width: "100%", height: 330 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={105}
                label
              >
                {pieData.map((entry) => (
                  <Cell
                    key={entry.name}
                    fill={statusColors[entry.name]}
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}

export default OrderStatusChart;

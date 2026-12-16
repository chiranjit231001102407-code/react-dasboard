
import React from "react";

import {
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip
} from "@mui/material";

import { statusColors } from "../data/orders";

function RecentOrders({ orders }) {
  const recentOrders = [...orders].sort(
    (a, b) => b.date.localeCompare(a.date)
  );

  return (
    <Card className="orders-card">
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>
          Recent Orders
        </Typography>

        <TableContainer component={Paper} elevation={0}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell><b>Order ID</b></TableCell>
                <TableCell><b>Customer</b></TableCell>
                <TableCell><b>Category</b></TableCell>
                <TableCell><b>Amount</b></TableCell>
                <TableCell><b>Date</b></TableCell>
                <TableCell><b>Status</b></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <TableRow key={order.id} hover>
                    <TableCell>{order.id}</TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.category}</TableCell>
                    <TableCell>
                      ₹{order.amount.toLocaleString("en-IN")}
                    </TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>
                      <Chip
                        label={order.status}
                        size="small"
                        sx={{
                          backgroundColor:
                            `${statusColors[order.status]}20`,
                          color: statusColors[order.status],
                          fontWeight: "bold"
                        }}
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No orders found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}

export default RecentOrders;

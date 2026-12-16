
import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Avatar
} from "@mui/material";

import {
  AttachMoney,
  TrendingUp,
  ShoppingCart,
  People
} from "@mui/icons-material";

function SummaryCards({ revenue, sales, orders, customers }) {

  const cards = [
    {
      title: "Total Revenue",
      value: `₹${revenue.toLocaleString("en-IN")}`,
      icon: <AttachMoney />,
      color: "#2563eb",
      subtitle: "Completed order revenue"
    },
    {
      title: "Total Sales",
      value: sales,
      icon: <TrendingUp />,
      color: "#16a34a",
      subtitle: "Completed sales"
    },
    {
      title: "Total Orders",
      value: orders,
      icon: <ShoppingCart />,
      color: "#f59e0b",
      subtitle: "Total filtered orders"
    },
    {
      title: "Total Customers",
      value: customers,
      icon: <People />,
      color: "#9333ea",
      subtitle: "Unique customers"
    }
  ];

  return (
    <Grid container spacing={3}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.title}>
          <Card className="summary-card">
            <CardContent>
              <Box className="summary-top">
                <Typography color="text.secondary">
                  {card.title}
                </Typography>

                <Avatar sx={{ bgcolor: card.color }}>
                  {card.icon}
                </Avatar>
              </Box>

              <Typography variant="h4" fontWeight="bold" sx={{ mt: 2 }}>
                {card.value}
              </Typography>

              <Typography variant="caption" color="text.secondary">
                {card.subtitle}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}

export default SummaryCards;

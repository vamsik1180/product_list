import React from "react";
import {
  Grid,
  Card,
  CardContent,
  Typography,
  CardActions,
  Button,
  Chip,
  Box,
} from "@mui/material";
import type { Product } from "../config/interfaces";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
}

const ProductCardView: React.FC<Props> = ({ products, onEdit }) => {
  return (
    <Grid container spacing={2}>
      {products.map((product) => (
        <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "grey.200",
              background: "linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)",
              transition: "all 0.25s ease",
              "&:hover": {
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                transform: "translateY(2px)",
              },
            }}
          >
            <CardContent sx={{ pb: 1 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={1}
              >
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 700, color: "grey.900" }}
                >
                  {product.name}
                </Typography>

                <Chip
                  label={product.stock > 0 ? "In Stock" : "Out of Stock"}
                  size="small"
                  sx={{
                    backgroundColor:
                      product.stock > 0 ? "success.light" : "error.light",
                    color: product.stock > 0 ? "success.dark" : "error.dark",
                    fontWeight: 600,
                  }}
                />
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  color: "primary.secondary",
                  mb: 0.5,
                }}
              >
                ₹ {product.price}
              </Typography>

              <Typography
                variant="body2"
                sx={{ color: "text.secondary", mb: 0.5 }}
              >
                Category: <strong>{product.category}</strong>
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Stock: {product.stock}
              </Typography>
            </CardContent>

            <CardActions sx={{ px: 2, pb: 2 }}>
              <Button
                fullWidth
                variant="contained"
                onClick={() => onEdit(product)}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 2,
                  background:
                    "linear-gradient(135deg, #636484ff 0%, #7d8795ff 100%)",
                  boxShadow: "none",
                  "&:hover": {
                    background:
                      "linear-gradient(135deg, #636484ff 0%, #7d8795ff 100%)",
                  },
                }}
              >
                Edit Product
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
};

export default ProductCardView;

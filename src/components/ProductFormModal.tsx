import React from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
} from "@mui/material";
import type { Product } from "../config/interfaces";

interface Props {
  open?: boolean;
  product: Product;
  errors: Record<string, string>;
  onChange: (product: Product, field?: string) => void;
  onSave: () => void;
  onClose: () => void;
}

const ProductFormModal: React.FC<Props> = ({
  open = true,
  product,
  errors,
  onChange,
  onSave,
  onClose,
}) => {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ color: "#3e3b68ff", fontWeight: "bold" }}>
        {product.id ? "Edit Product" : "Add Product"}
      </DialogTitle>
      <DialogContent>
        <Grid container spacing={2} mt={1}>
          <Grid size={12}>
            <TextField
              label="Name"
              fullWidth
              value={product.name}
              error={!!errors.name}
              helperText={errors.name}
              onChange={(e) =>
                onChange(
                  { ...product, name: e.target.value.trimStart() },
                  "name"
                )
              }
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Price"
              type="number"
              fullWidth
              value={product.price}
              error={!!errors.price}
              helperText={errors.price}
              onChange={(e) =>
                onChange(
                  { ...product, price: Math.max(0, Number(e.target.value)) },
                  "price"
                )
              }
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              label="Stock"
              type="number"
              fullWidth
              value={product.stock}
              onChange={(e) =>
                onChange({
                  ...product,
                  stock: Math.max(0, Number(e.target.value)),
                })
              }
            />
          </Grid>

          <Grid size={12}>
            <TextField
              label="Category"
              fullWidth
              value={product.category}
              error={!!errors.category}
              helperText={errors.category}
              onChange={(e) =>
                onChange(
                  { ...product, category: e.target.value.trimStart() },
                  "category"
                )
              }
            />
          </Grid>

          <Grid size={12}>
            <TextField
              label="Description"
              multiline
              rows={3}
              fullWidth
              value={product.description}
              onChange={(e) =>
                onChange(
                  { ...product, description: e.target.value },
                  "description"
                )
              }
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} sx={{ color: "#3e3b68ff" }}>
          Cancel
        </Button>
        <Button
          variant="contained"
          sx={{ background: "#3e3b68ff" }}
          onClick={onSave}
        >
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default ProductFormModal;

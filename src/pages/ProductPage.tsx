import React, { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  toggleProductModal,
  setEditProductData,
  setSearchKey,
  setCurrentPage,
  setProducts,
} from "../redux/slice/productSlice";
import type { RootState } from "../redux/store";
import type { Product } from "../config/interfaces";

import {
  Stack,
  TextField,
  Button,
  ToggleButton,
  ToggleButtonGroup,
  Pagination,
  Typography,
  Box,
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import ProductListView from "../components/ProductListView";
import ProductCardView from "../components/ProductCardView";
import ProductFormModal from "../components/ProductFormModal";

function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const ProductPage: React.FC = () => {
  const dispatch = useDispatch();
  const {
    products,
    searchKey,
    currentPage,
    itemsPerPage,
    toggleProductModal: isModalOpen,
    editProductData,
  } = useSelector((state: RootState) => state.ProductList);

  const [view, setView] = useState<"list" | "card">("list");
  const [form, setForm] = useState<Product>(editProductData);
  const [errors, setErrors] = useState<Record<string, string>>({});



  const debouncedSearch = useDebounce(searchKey);

  const filtered = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(debouncedSearch.toLowerCase())
      ),
    [products, debouncedSearch]
  );

  const start = (currentPage - 1) * itemsPerPage;
  const paginated = filtered.slice(start, start + itemsPerPage);

const validate = () => {
  const event: Record<string, string> = {};

  if (!form.name.trim()) event.name = "Required";
  if (form.price <= 0) event.price = "Invalid price";
  if (!form.category.trim()) event.category = "Required";

  setErrors(event);
  return !Object.keys(event).length;
};


 const save = () => {
  if (!validate()) return;

  const cleanedForm: Product = {
    ...form,
    name: form.name.trim(),
    category: form.category.trim(),
  };

  if (!cleanedForm.id) {
    dispatch(
      setProducts([
        ...products,
        {
          ...cleanedForm,
          id: Date.now(),
          createdAt: new Date().toISOString(),
        },
      ])
    );
  } else {
    dispatch(
      setProducts(
        products.map((product) =>
          product.id === cleanedForm.id ? cleanedForm : product
        )
      )
    );
  }

  dispatch(toggleProductModal(false));
};


  const handleFormChange = (updated: Product, field?: string) => {
  setForm(updated);

  if (field) {
    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  }
};


  const edit = (product: Product) => {
    dispatch(setEditProductData(product));
    dispatch(toggleProductModal(true));
  };

    useEffect(() => {
    setForm(editProductData);
  }, [editProductData]);

  useEffect(() => {
  if (isModalOpen) {
    setErrors({});
  }
}, [isModalOpen]);

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <Box
        sx={{
          height: "10vh",
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#a1a2a1ff",
          padding: "16px",
        }}
      >
        <Typography variant="h5" sx={{ color: "#fff" }}>Products</Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          mb={1}
          alignItems="center"
        >
        <TextField
  placeholder="Search products..."
  size="small"
  onChange={(e) => dispatch(setSearchKey(e.target.value))}
  sx={{
    "& .MuiOutlinedInput-root": {
      borderRadius: "20px",
    },
  }}
/>

          <ToggleButtonGroup
            value={view}
            exclusive
            onChange={(_, v) => v && setView(v)}
            sx={{
              backgroundColor: "#f1f5f9",
              borderRadius: "999px",
              padding: "4px",
              border: "1px solid #e2e8f0",
              "& .MuiToggleButtonGroup-grouped": {
                border: "none",
                borderRadius: "999px !important",
                margin: "0 2px",
                padding: "4px 10px",
                fontWeight: 600,
                textTransform: "none",
                color: "#475569",
                transition: "all 0.25s ease",
              },
              "& .MuiToggleButton-root.Mui-selected": {
                background: "#3e3b68ff",
                color: "#fff",
                boxShadow: "0 4px 14px rgba(99,102,241,0.35)",
              },
              "& .MuiToggleButton-root.Mui-selected:hover": {
                                background: "#3e3b68ff",
              },
            }}

          >
            <ToggleButton value="list">List</ToggleButton>
            <ToggleButton value="card">Grid</ToggleButton>
          </ToggleButtonGroup>

          <Button
            variant="contained"
            sx={{ background: "#3e3b68ff",borderRadius:"20px"}}
            startIcon={<AddIcon />}
            onClick={() => {
              dispatch(
                setEditProductData({
                  id: 0,
                  name: "",
                  price: 0,
                  category: "",
                  stock: 0,
                  description: "",
                  createdAt: "",
                  isActive: true,
                  tags: [],
                })
              );
              dispatch(toggleProductModal(true));
            }}
          >
            Add Product
          </Button>
        </Stack>
      </Box>
     
     <Box sx={{padding: "16px",height:"85vh", display:"flex", flexDirection:"column", justifyContent:"space-between"}}>
      <Box sx={{ height: "78vh", width: "100%", overflowY: "auto" }}>
        {view === "list" ? (
          <ProductListView products={paginated} onEdit={edit} />
        ) : (
          <ProductCardView products={paginated} onEdit={edit} />
        )}
      </Box>

      <Stack
        alignItems="center"
        sx={{ height: "7vh", display: "flex", justifyContent: "center" }}
      >
        <Pagination
          count={Math.ceil(filtered.length / itemsPerPage)}
          page={currentPage}
          onChange={(_, p) => dispatch(setCurrentPage(p))}
        />
      </Stack>
      </Box> 

      <ProductFormModal
        open={isModalOpen}
        product={form}
        errors={errors}
  onChange={handleFormChange}        onSave={save}
        onClose={() => {
          setErrors({});
          dispatch(toggleProductModal(false));
        }}
      />
    </Box>
  );
};

export default ProductPage;

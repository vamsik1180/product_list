import React from "react";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  IconButton,
  TableContainer,
  Paper,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import type { Product } from "../config/interfaces";

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
}

const ProductListView: React.FC<Props> = ({ products, onEdit }) => {
  return (
    <TableContainer
      component={Paper}
      sx={{ maxHeight: "100%", border: "2px solid #3E3B68" }}
    >
      <Table stickyHeader size="small">
        <TableHead>
          <TableRow
            sx={{
              backgroundColor: "#3E3B68",
              "& .MuiTableCell-root": {
                color: "#fff",
                fontWeight: "bold",
                backgroundColor: "#3E3B68",
                height:"60px"
              }
            }}
          >
            <TableCell>Name</TableCell>
            <TableCell>Price</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell align="right">Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {products.length > 0 ? products.map((product) => (
            <TableRow key={product.id} hover>
              <TableCell>{product.name}</TableCell>
              <TableCell>₹ {product.price}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>{product.stock}</TableCell>
              <TableCell align="right">
                <IconButton color="primary" onClick={() => onEdit(product)}>
                  <EditIcon />
                </IconButton>
              </TableCell>
            </TableRow>
          )): <TableRow sx={{height:"20vh"}}><TableCell colSpan={5} align="center">Data Not Found</TableCell></TableRow>}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProductListView;

import { createSlice } from "@reduxjs/toolkit";
import type { Product } from "../../config/interfaces";
import { productList } from "../../config/apiData";

export interface ProductListState {
  products: Product[];
  toggleProductModal: boolean;
  editProductData: Product;
  filterProducts: Product[];
  searchKey: string;
  currentPage: number;
  itemsPerPage: number;
  sortBy: "" | "price" | "name" | "category" | "status";
  sortOrder: "asc" | "desc";
}

const initialState: ProductListState = {
  products: productList,
  toggleProductModal: false,
  filterProducts: [],
  editProductData: {
    id: 0,
    name: "",
    price: 0,
    category: "",
    stock: 0,
    description: "",
    createdAt: "",
    isActive: false,
    tags: [],
  },
  searchKey: "",
  currentPage: 1,
  itemsPerPage: 20,
  sortBy: "",
  sortOrder: "asc",
};

const productListSlice = createSlice({
  name: "productList",
  initialState,
  reducers: {
    toggleProductModal(state, action) {
      state.toggleProductModal = action.payload;
    },

    setProducts(state, action) {
      state.products = action.payload;
    },

    setFilterProducts(state, action) {
      state.filterProducts = action.payload;
    },

    setEditProductData(state, action) {
      state.editProductData = action.payload;
    },

    setSearchKey(state, action) {
      state.searchKey = action.payload;
      state.currentPage = 1;
    },

    setCurrentPage(state, action) {
      state.currentPage = action.payload;
    },

    setItemsPerPage(state, action) {
      state.itemsPerPage = action.payload;
      state.currentPage = 1;
    },

    setSortBy(
      state,
      action
    ) {
      state.sortBy = action.payload;
    },

    setSortOrder(state, action) {
      state.sortOrder = action.payload;
    },
  },
});

export const {
  toggleProductModal,
  setProducts,
  setFilterProducts,
  setEditProductData,
  setSearchKey,
  setCurrentPage,
  setItemsPerPage,
  setSortBy,
  setSortOrder,
} = productListSlice.actions;

export default productListSlice.reducer;

export interface Product {
  id: number
  name: string
  price: number
  category: string
  stock: number
  description: string
  createdAt: string
  isActive: boolean
  tags: string[]
}


export interface IProductTableProps {
  products: Product[];
  onEdit: (product:Product)=>void;
}
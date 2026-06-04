import { ProductDataType } from "@/type";
import ProductList from "./components/ProductList";
export default function HomePage() {
  const products: ProductDataType[] = [
    {
      id: 1,
      name: "Laptop",
      category: "Electronics",
      price: 999.99,
      inStock: true,
    },
    {
      id: 2,
      name: "Smartphone",
      category: "Electronics",
      price: 499.99,
      inStock: false,
    },
    {
      id: 3,
      name: "Headphones",
      category: "Accessories",
      price: 199.99,
      inStock: true,
    },
    {
      id: 4,
      name: "Coffee Maker",
      category: "Home Appliances",
      price: 79.99,
      inStock: true,
    },
    {
      id: 5,
      name: "Gaming Console",
      category: "Electronics",
      price: 299.99,
      inStock: false,
    },
    {
      id: 6,
      name: "Bluetooth Speaker",
      category: "Accessories",
      price: 59.99,
      inStock: true,
    },
    {
      id: 7,
      name: "Washing Machine",
      category: "Home Appliances",
      price: 699.99,
      inStock: false,
    },
    {
      id: 8,
      name: "Refrigerator",
      category: "Home Appliances",
      price: 899.99,
      inStock: true,
    },
    {
      id: 9,
      name: "Smart Watch",
      category: "Electronics",
      price: 149.99,
      inStock: true,
    },
    {
      id: 10,
      name: "Wireless Mouse",
      category: "Accessories",
      price: 29.99,
      inStock: true,
    },

    {
      id: 11,
      name: "Keyboard",
      category: "Accessories",
      price: 49.99,
      inStock: false,
    },
    {
      id: 12,
      name: "Monitor",
      category: "Electronics",
      price: 249.99,
      inStock: true,
    },
    {
      id: 13,
      name: "Desk Lamp",
      category: "Home Appliances",
      price: 39.99,
      inStock: true,
    },
    {
      id: 14,
      name: "Air Conditioner",
      category: "Home Appliances",
      price: 1099.99,
      inStock: false,
    },
    {
      id: 15,
      name: "Tablet",
      category: "Electronics",
      price: 329.99,
      inStock: true,
    },

    {
      id: 16,
      name: "Power Bank",
      category: "Accessories",
      price: 24.99,
      inStock: true,
    },
    {
      id: 17,
      name: "Router",
      category: "Electronics",
      price: 89.99,
      inStock: false,
    },
    {
      id: 18,
      name: "Electric Kettle",
      category: "Home Appliances",
      price: 34.99,
      inStock: true,
    },
    {
      id: 19,
      name: "Camera",
      category: "Electronics",
      price: 549.99,
      inStock: true,
    },
    {
      id: 20,
      name: "Tripod",
      category: "Accessories",
      price: 44.99,
      inStock: false,
    },
    {
      id: 21,
      name: "Microwave Oven",
      category: "Home Appliances",
      price: 199.99,
      inStock: true,
    },
    {
      id: 22,
      name: "Printer",
      category: "Electronics",
      price: 159.99,
      inStock: true,
    },
    {
      id: 23,
      name: "Scanner",
      category: "Electronics",
      price: 129.99,
      inStock: false,
    },
    {
      id: 24,
      name: "USB Hub",
      category: "Accessories",
      price: 19.99,
      inStock: true,
    },
    {
      id: 25,
      name: "External Hard Drive",
      category: "Electronics",
      price: 99.99,
      inStock: true,
    },
    {
      id: 26,
      name: "Vacuum Cleaner",
      category: "Home Appliances",
      price: 249.99,
      inStock: false,
    },
    {
      id: 27,
      name: "Webcam",
      category: "Electronics",
      price: 69.99,
      inStock: true,
    },
    {
      id: 28,
      name: "Office Chair",
      category: "Furniture",
      price: 189.99,
      inStock: true,
    },
    {
      id: 29,
      name: "Bookshelf",
      category: "Furniture",
      price: 129.99,
      inStock: false,
    },
    {
      id: 30,
      name: "Standing Desk",
      category: "Furniture",
      price: 399.99,
      inStock: true,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <div className="max-w-6xl mx-auto">
        <ProductList products={products} />
      </div>
    </div>
  );
}

import { useQuery } from "@tanstack/react-query";
import { useProducts } from "../api/fetchApi";
import ProductCard from "../components/ProductCard";
import axios from "axios";
import { useState } from "react";
import { apiRequest } from "../utils/apiRequest";


const ShopPage = () => {

  const[category,setCategory] = useState("")
  const[sort,setSort] = useState("-created_at")

  // fetching all products 
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products",category, sort],
    queryFn: async () => {
      const res = await apiRequest.get("/products/",{
        params: {
          category__name: category, // call -> http://127.0.0.1:8000/api/products/?category__name=category
          ordering: sort // call -> http://127.0.0.1:8000/api/products/?ordering=sort
        }
      });
      return res.data;
    }
})

// featching all categories
  const { data: categories} = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const res = await apiRequest.get("/categories/");
      return res.data;
    }
})

console.log(data);
console.log(categories);


  return (
    <div className="container my-20">
      {/* top */}
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-semibold text-slate-800">Shop</h2>

        {/* filters */}
        <div className="flex gap-4 items-center">
          {/* filter by category */}
          <div>
            <label htmlFor="category">Filter By Category:</label>
          <select onChange={e=>setCategory(e.target.value)} name="category" id="category">
            <option value="">All</option>
            {
              categories?.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))
            }
          </select>
          </div>
          {/* sort by price */}
          <div>
            <label htmlFor="sort">Sort by Price:</label>
          <select 
          onChange={e=>setSort(e.target.value)} 
          name="sort" id="sort">
            <option value="">Sort</option>
            <option value="price">Price Low to High</option>
            <option value="-price">Price High to Low</option>
          </select>
          </div>
        </div>
      </div>

      <div className="w-full border-b border-slate-300 my-10" />
      {/* product list */}
      <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {isLoading ? (
          "loading..."
        ) : isError ? (
          <p>Error: {error.message}</p>
        ) : (
          data.map((item) => <ProductCard key={item.id} item={item} />)
        )}
      </div>
    </div>
  );
};

export default ShopPage;

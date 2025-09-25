// "use client";

// import React, { createContext, useContext, useState } from "react";
// import axios from "axios";

// const ProductContext = createContext<any>(undefined);

// export const ProductWrapper = ({ children }: { children: React.ReactNode }) => {
//   const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(false);
//     const [currentCategory, setCurrentCategory] = useState<string | null>(null);

//   const [pagination, setPagination] = useState({
//     currentPage: 1,
//     totalPages: 1,
//     totalCount: 0,
//   });

//   // Search by category
//   const searchProducts = async (category: string) => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `http://localhost:3000/api/v1/products/category/${category}`
//       );
//       setProducts(res.data);
//     } catch (error) {
//       console.error("Failed to fetch products:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // 🔍 Search by product name (partial or full)
//   const searchProductsByName = async (name: string) => {
//     try {
//       setLoading(true);
//       const res = await axios.get(
//         `http://localhost:3000/api/v1/products/search/${name}`
//       );
//       setProducts(res.data);
//     } catch (error) {
//       console.error("Failed to fetch products by name:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // const fetchPaginatedProducts = async (page = 1, limit = 8) => {
//   //   try {
//   //     setLoading(true);
//   //     const res = await axios.get(
//   //       `http://localhost:3000/api/v1/products/page/${page}/limit/${limit}`
//   //     );

//   //     setProducts(res.data.products);
//   //     setPagination({
//   //       currentPage: res.data.currentPage,
//   //       totalPages: res.data.totalPages,
//   //       totalCount: res.data.totalCount,
//   //     });
//   //   } catch (error) {
//   //     console.error("Failed to fetch paginated products:", error);
//   //     setProducts([]);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   //   const fetchPaginatedProducts = async (
//   //   page = 1,
//   //   limit = 8,
//   //   category?: string
//   // ) => {
//   //   try {
//   //     setLoading(true);

//   //     let url = `http://localhost:3000/api/v1/products/page/${page}/limit/${limit}`;
//   //     if (category) {
//   //       url += `?category=${category}`;
//   //       setCurrentCategory(category); // Track current category
//   //     }

//   //     const res = await axios.get(url);

//   //     setProducts(res.data.products);
//   //     setPagination({
//   //       currentPage: res.data.page,
//   //       totalPages: res.data.totalPages,
//   //       totalCount: res.data.totalCount,
//   //     });
//   //   } catch (error) {
//   //     console.error("Failed to fetch paginated products:", error);
//   //     setProducts([]);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   const fetchPaginatedProducts = async (
//   page = 1,
//   limit = 8,
//   category?: string
// ) => {
//   try {
//     setLoading(true);
//     let url = `http://localhost:3000/api/v1/products/page/${page}/limit/${limit}`;
//     if (category) {
//       url += `?category=${category}`;
//       setCurrentCategory(category);
//     }

//     const res = await axios.get(url);

//     setProducts(res.data.products);
//     setPagination({
//       currentPage: res.data.page,
//       totalPages: res.data.totalPages,
//       totalCount: res.data.totalCount,
//     });
//   } catch (error) {
//     console.error("Failed to fetch paginated products:", error);
//     setProducts([]);
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <ProductContext.Provider
//       value={{ products, loading, searchProductsByName, fetchPaginatedProducts, pagination }}
//     >
//       {children}
//     </ProductContext.Provider>
//   );
// };

// export function useProductContext() {
//   return useContext(ProductContext);
// }

"use client";

import React, { createContext, useContext, useState } from "react";
import axios from "axios";

const ProductContext = createContext<any>(undefined);

export const ProductWrapper = ({ children }: { children: React.ReactNode }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]); // 👈 New state for categories
  const [loading, setLoading] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<string | null>(null);
  const [category, setCategory] = useState();

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalCount: 0,
  });

  // 🆕 Fetch all categories
  const fetchAllCategories = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:3000/api/v1/categories");
      setCategories(res.data); // Adjust if data is nested, e.g., res.data.categories
    } catch (error) {
      console.error("Failed to fetch categories:", error);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  const searchProducts = async (category: string) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/v1/products/category/${category}`
      );
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  };

  // const searchProductsByName = async (name: string) => {
  //   console.log("======== NAME : ", name);

  //   try {
  //     setLoading(true);
  //     const res = await axios.get(
  //       `http://localhost:3000/api/v1/products/search/${name}`
  //     );
  //     setProducts(res.data);
  //   } catch (error) {
  //     console.error("Failed to fetch products by name:", error);
  //   } finally {
  //     setLoading(false);
  //   }
  // };

  const searchProductsByName = async (name: string) => {
    console.log("======== NAME : ", name);

    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/v1/products/search/by-name`,
        {
          params: { name },
        }
      );
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to fetch products by name:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPaginatedProducts = async (
    page = 1,
    limit = 8,
    category?: string
  ) => {
    try {
      setLoading(true);
      let url = `http://localhost:3000/api/v1/products/page/${page}/limit/${limit}`;
      if (category) {
        url += `?category=${category}`;
        setCurrentCategory(category);
      }

      const res = await axios.get(url);

      setProducts(res.data.products);
      setPagination({
        currentPage: res.data.page,
        totalPages: res.data.totalPages,
        totalCount: res.data.totalCount,
      });
    } catch (error) {
      console.error("Failed to fetch paginated products:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const getProductById = async (productId: string) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/v1/products/${productId}`
      );
      return res.data;
    } catch (error) {
      console.error("Failed to fetch product by ID:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getCategoryById = async (categoryId: string) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/v1/categories/${categoryId}`
      );
      setCategory(res.data);
    } catch (error) {
      console.error("Failed to fetch category by ID:", error);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const getProductsByCategoryId = async (categoryId: string) => {
    try {
      setLoading(true);
      const res = await axios.get(
        `http://localhost:3000/api/v1/products/category/${categoryId}`
      );
      setProducts(res.data);
    } catch (error) {
      console.error("Failed to fetch products by category ID:", error);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        categories, // 👈 Provide categories to context consumers
        loading,
        pagination,
        category,
        searchProductsByName,
        fetchPaginatedProducts,
        fetchAllCategories, // 👈 Provide function to fetch categories
        getProductById, // 👈 Add it here
        getCategoryById, // 👈 Add it here
        getProductsByCategoryId, // 👈 Add it here
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export function useProductContext() {
  return useContext(ProductContext);
}

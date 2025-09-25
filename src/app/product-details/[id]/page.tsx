// "use client";

// import React, { useEffect } from "react";
// import { products } from "@/utils/products"; // Adjust path if needed
// import ProductDetails from "@/ui-core/layouts/ProductDetails"; // Adjust path if needed
// import SelectedProduct from "@/ui-core/layouts/SIBN/SelectedProduct";
// import MainNavBar from "@/ui-core/components/organisms/SIBN/MainNavBar";
// import Footer from "@/ui-core/layouts/SIBN/Footer";
// import { useProductContext } from "@/context/ProductContext";

// interface PageProps {
//   params: {
//     id: string;
//   };
// }

// const Page = ({ params }: PageProps) => {
//   const productId = params.id;
//   let product = {};
//   // console.log(productId);
//   const { getProductById } = useProductContext();

// useEffect(() => {
//   const fetchProduct = async () => {
//     product = await getProductById(productId);
//     console.log("Fetched Product:", product);
//   };

//   fetchProduct();
// }, []);

//   // const found = products.find((p) => p.id === productId);

//   // if (!found) {
//   //   return (
//   //     <div>
//   //       <MainNavBar />
//   //       <div className="text-red-500 text-lg">Product not found.</div>
//   //       <Footer />
//   //     </div>
//   //   );
//   // }

//   return (
//     <div>
//       <MainNavBar />
//       {/* <h1>{productId}</h1> */}
//       <SelectedProduct
//         product={{
//           title:
//             "Lenovo ThinkPad P14s Gen 5 Intel Laptop, 14.5” IPS 120Hz, Ultra 7 155H",
//           price: "US $1,285.99",
//           originalPrice: "US $2,539.00",
//           discountPercent: "49%",
//           image: "/SIBN/laptop.png",
//           images: ["/SIBN/laptop.png", "/SIBN/laptop.png", "/SIBN/laptop.png"],
//           tags: ["Laptop", "Gaming"],
//           description:
//             "Unlock AI efficiency for superior computing process with the ThinkPad P14s Gen 5 mobile workstation. Driven by Intel® Core™ Ultra processor with an integrated Neural Processing Unit (NPU), this machine ensures peak performance on the go. While Intel vPro® boosts enterprise security, pro-grade NVIDIA® RTX™ graphics simplify heavy workflows.",
//         }}
//         related={{
//           title:
//             "Lenovo ThinkPad P14s Gen 5 Intel Laptop, 14.5” IPS 120Hz, Ultra 7 155H",
//           price: "US $1,285.99",
//           image: "/SIBN/laptop.png",
//           description: "",
//         }}
//         seller={{
//           name: "Seller Name",
//           email: "User.Test@Samplemail.Net",
//           location: "Flat 12, Oakwood Court, 45 High Street, Bristol BS1 5LT",
//           reviews: [
//             {
//               author: "Axator",
//               rating: 5,
//               text: "Thank You! For a Good Quality Computer. This Works Perfectly As Described. Good Value. Like New Condition. I Love It! Thank You!",
//             },
//             {
//               author: "Axator",
//               rating: 4,
//               text: "Thank You! For a Good Quality Computer. This Works Perfectly As Described. Good Value. Like New Condition. I Love It! Thank You!",
//             },
//             {
//               author: "Axator",
//               rating: 4,
//               text: "Thank You! For a Good Quality Computer. This Works Perfectly As Described. Good Value. Like New Condition. I Love It! Thank You!",
//             },
//             {
//               author: "Axator",
//               rating: 4,
//               text: "Thank You! For a Good Quality Computer. This Works Perfectly As Described. Good Value. Like New Condition. I Love It! Thank You!",
//             },
//           ],
//         }}
//       />
//       <Footer />
//     </div>
//   );
// };

// export default Page;

"use client";

import React, { useEffect, useState } from "react";
import SelectedProduct from "@/ui-core/layouts/SIBN/SelectedProduct";
import MainNavBar from "@/ui-core/components/organisms/SIBN/MainNavBar";
import Footer from "@/ui-core/layouts/SIBN/Footer";
import { useProductContext } from "@/context/ProductContext";

interface PageProps {
  params: {
    id: string;
  };
}

const Page = ({ params }: PageProps) => {
  const { id: productId } = params;
  const { getProductById, getCategoryById, category } = useProductContext();

  const [product, setProduct] = useState<any>(null);
  // const [category, setCategory] = useState<string>("");

  useEffect(() => {
    const fetchProduct = async () => {
      const data = await getProductById(productId);
      await getCategoryById(data?.categoryId)
      // setCategory(categoryData);
      setProduct(data);
    };
    fetchProduct();
  }, [productId]);

  if (!product) return <div className="text-center mt-10">Loading...</div>;
  

  

  return (
    <div>
      <MainNavBar />
      <SelectedProduct
      product={product}
      category={category}
        // product={{
        //   id: product.id,
        //   name: product.name,
        //   price: product.price,
        //   disPrice: product.disPrice,
        //   discount: product.discount,
        //   description: product.description,
        //   imageUrls: product.imageUrls,
        // }}
        // related={{
        //   title: product.name,
        //   price: Number(product.price),
        //   image: product.imageUrls?.[0]?.url || "/placeholder.png",
        //   description: "",
        // }}
        // seller={{
        //   name: "Demo Seller",
        //   email: "demo@example.com",
        //   location: "No 123, Galle Road, Colombo, Sri Lanka",
        //   reviews: [
        //     {
        //       author: "Axator",
        //       rating: 5,
        //       text: "Thank you for a good quality product. Works perfectly!",
        //     },
        //   ],
        // }}
      />
      <Footer />
    </div>
  );
};

export default Page;

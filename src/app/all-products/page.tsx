'use client';

import SelectedProduct from "@/ui-core/layouts/SIBN/SelectedProduct";

export default function SelectedProductPage() {
  const dummyProduct = {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description:
      'Experience high-quality sound with noise cancellation and long battery life.',
    price: 99.99,
    disPrice: '79.99',
    discount: 20,
    imageUrls: [
      { id: 'img1', url: 'https://img.drz.lazcdn.com/static/lk/p/923f0d15b3660b22f5a4bb969035d908.png_720x720q80.png_.webp' },
      { id: 'img2', url: 'https://img.drz.lazcdn.com/static/lk/p/c8ba66e91378a0f6d8a56d3fd6453091.png_720x720q80.png_.webp' },
      { id: 'img3', url: 'https://img.drz.lazcdn.com/static/lk/p/de41225e0fbaac6d5a8225ce1ba1b301.png_720x720q80.png_.webp' },
      { id: 'img4', url: 'https://img.drz.lazcdn.com/static/lk/p/2ea74a00fcb155fef7671db1c9a0f956.png_720x720q80.png_.webp' },
    ],
  };

  const dummySeller = {
    name: 'Tech Galaxy',
    email: 'support@techgalaxy.com',
    location: 'San Francisco, CA',
    reviews: [
      {
        author: 'John Doe',
        rating: 5,
        text: 'Great service!',
      },
    ],
  };

  const dummyRelatedProduct = {
    id: '2',
    name: 'Noise Cancelling Earbuds',
    description: 'Compact and powerful with immersive sound.',
    price: 49.99,
    disPrice: '39.99',
    discount: 20,
    imageUrls: [{ id: 'img4', url: '/images/earbuds.jpg' }],
  };

  return (
    <SelectedProduct
      product={dummyProduct}
      related={dummyRelatedProduct}
      seller={dummySeller}
    />
  );
}

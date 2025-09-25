import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Poppins } from "next/font/google";
import "./globals.css";
import { NewNavbar } from "@/ui-core/components/organisms/NewNavbar";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { CartWrapper } from "@/context/CartContext";
import { ClerkProvider } from "@clerk/nextjs";
import { ProductWrapper } from "@/context/ProductContext";

const inter = Inter({ subsets: ["latin"] });

const poppins = Poppins({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Tesbious E-Commerce",
  description: "User Frontend for Tesbious Technologies E-Commerce Application",
};

// const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

// if (!PUBLISHABLE_KEY) {
//   throw new Error("Missing Publishable Key");
// }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
      <html lang="en" className={poppins.variable}>
        <body className="font-poppins">
          <ProductWrapper>
            <CartWrapper>
              {/* <NewNavbar /> */}
              <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
              />
              {children}
            </CartWrapper>
          </ProductWrapper>
        </body>
      </html>
    // </ClerkProvider>
  );
}

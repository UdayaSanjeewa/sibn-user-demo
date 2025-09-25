import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/ui/app-sidebar";
import { ProductWrapper } from "@/context/ProductContext";
import MainNavBar from "@/ui-core/components/organisms/SIBN/MainNavBar";
import Footer from "@/ui-core/layouts/SIBN/Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    // <SidebarProvider>
    //   <AppSidebar />
    <main>
      {/* <ProductWrapper>
        <SidebarTrigger /> */}
      <MainNavBar />
      {children}
      <Footer />
      {/* </ProductWrapper> */}
    </main>
    // </SidebarProvider>
  );
}

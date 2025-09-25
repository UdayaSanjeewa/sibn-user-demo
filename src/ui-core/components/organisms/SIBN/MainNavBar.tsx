import NavBar from "../../molecules/SIBN/NavBar";
import SubNavBar from "../../molecules/SIBN/SubNavBar";

export default function MainNavBar() {
  return (
    <div className="sticky top-0 z-50 bg-white shadow-sm border-b">
      {/* Top Main Navigation */}
      <NavBar />

      {/* Sub Category Navigation */}
      <SubNavBar />
    </div>
  );
}

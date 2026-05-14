import Breadcrumb from "./Breadcrumb";
import { Outlet, Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="h-[100dvh] bg-gray-200 font-sans">

      <div className="flex flex-col items-center gap-8">

        <h1 className="text-5xl font-bold text-black mt-20 tracking-tight">
          My Breadcrumb Component 🍞
        </h1>

        <Breadcrumb />

        <Outlet />

        <div className="flex gap-4 p-2">

          <Link
            to="products"
            className="rounded-md p-3 bg-[#777] text-white hover:bg-black transition-all"
          >
            Products
          </Link>

          <Link
            to="products/1"
            className="rounded-md p-3 bg-[#777] text-white hover:bg-black transition-all"
          >
            Single Product
          </Link>

        </div>

      </div>

    </div>
  );
}
import Products from "./Products";
import "./App.css";

export default function App() {
  return (
    <div className="min-h-screen bg-[#1a1a1a] flex justify-center py-10 px-4">
      <div className="w-full max-w-[1200px] bg-[#EDBB99] rounded-xl shadow-2xl p-10">
        <Products />
      </div>
    </div>
  );
}
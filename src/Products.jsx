import { useState } from "react";
import Breadcrumb from "./Breadcrumb";

export default function Products() {
  const [sizeFilter, setSizeFilter] = useState(null);
  const [colorFilter, setColorFilter] = useState(null);

  const dogsArray = [
    { size: "S", color: "white", image: "https://placedog.net/400/500?id=1", name: "Gigi", age: 1 },
    { size: "M", color: "white", image: "https://placedog.net/400/500?id=2", name: "Tom", age: 2 },
    { size: "L", color: "white", image: "https://placedog.net/400/500?id=3", name: "Jake", age: 3 },
    { size: "S", color: "black", image: "https://placedog.net/400/500?id=4", name: "Hill", age: 1 },
    { size: "M", color: "black", image: "https://placedog.net/400/500?id=5", name: "Jack", age: 2 },
    { size: "L", color: "black", image: "https://placedog.net/400/500?id=6", name: "Jones", age: 3 },
    { size: "S", color: "brown", image: "https://placedog.net/400/500?id=10", name: "Herbert", age: 1 },
    { size: "M", color: "brown", image: "https://placedog.net/400/500?id=8", name: "Coco", age: 2 },
    { size: "L", color: "brown", image: "https://placedog.net/400/500?id=9", name: "Benny", age: 3 },
  ];

  const filteredDogs = dogsArray.filter((dog) => {
    if (sizeFilter && dog.size !== sizeFilter) return false;
    if (colorFilter && dog.color !== colorFilter) return false;
    return true;
  });

  return (
    <div className="flex flex-col items-center">
      <h1 className="text-5xl font-bold text-black mb-8">
        Adopt Page 🐶
      </h1>

      <Breadcrumb
        sizeFilter={sizeFilter}
        colorFilter={colorFilter}
      />

      <main className="w-full">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {filteredDogs.map((dog) => (
            <div
              key={dog.name}
              className="bg-transparent flex flex-col"
            >
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl shadow-md mb-3">
                <img
                  className="w-full h-full object-cover"
                  src={dog.image}
                  alt=""
                />
              </div>

              <div className="grid grid-cols-2 gap-y-1 text-[13px] items-center">
                <div className="flex items-center gap-1">
                  <span className="font-bold text-gray-800">Name:</span>
                  <p className="text-white bg-[#5c3d2e] rounded px-2 py-0.5 font-bold">
                    {dog.name}
                  </p>
                </div>

                <div className="flex gap-1 justify-end">
                  <span className="font-bold text-gray-800">Size:</span>
                  <p className="text-black font-semibold">{dog.size}</p>
                </div>

                <div className="flex gap-1">
                  <span className="font-bold text-gray-800">Color:</span>
                  <p className="text-black capitalize font-semibold">{dog.color}</p>
                </div>

                <div className="flex gap-1 justify-end">
                  <span className="font-bold text-gray-800">Age:</span>
                  <p className="text-black font-semibold">
                    {`${dog.age} year${dog.age > 1 ? "s" : ""}`}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 self-start w-full max-w-sm">
          <h2 className="mb-4 text-2xl font-bold text-black">
            Filter by
          </h2>

          <div className="flex items-center mb-4 gap-2">
            <h3 className="w-16 font-bold text-black">Size:</h3>
            <div className="flex gap-2">
              {["All", "S", "M", "L"].map((s) => (
                <button
                  key={s}
                  onClick={() => setSizeFilter(s === "All" ? null : s)}
                  className={`px-4 py-1.5 rounded shadow-sm text-sm font-bold transition-all ${
                    (s === "All" && sizeFilter === null) || sizeFilter === s
                      ? "bg-[#5c3d2e] text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <h3 className="w-16 font-bold text-black">Color:</h3>
            <div className="flex gap-2">
              {["All", "White", "Brown", "Black"].map((c) => (
                <button
                  key={c}
                  onClick={() => setColorFilter(c === "All" ? null : c.toLowerCase())}
                  className={`px-4 py-1.5 rounded shadow-sm text-sm font-bold transition-all ${
                    (c === "All" && colorFilter === null) || colorFilter === c.toLowerCase()
                      ? "bg-[#5c3d2e] text-white"
                      : "bg-white text-black"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
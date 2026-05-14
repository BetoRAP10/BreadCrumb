import RightArrowImg from "./assets/right-icon.png";

export default function Breadcrumb({
  sizeFilter,
  colorFilter,
}) {
  return (
    <div className="mb-6 bg-transparent p-2">
      <ul className="flex items-center text-xl text-black font-semibold gap-2">
        <li className="cursor-pointer px-4 py-2 rounded-md bg-[#5c3d2e] text-white shadow-sm">
          All
        </li>

        {sizeFilter && (
          <>
            <img
              src={RightArrowImg}
              className="w-5 h-5 mx-2 opacity-50"
              alt=""
            />
            <li className="cursor-pointer px-4 py-2 rounded-md bg-white text-black shadow-sm border border-orange-100 capitalize">
              {sizeFilter}
            </li>
          </>
        )}

        {colorFilter && (
          <>
            <img
              src={RightArrowImg}
              className="w-5 h-5 mx-2 opacity-50"
              alt=""
            />
            <li className="cursor-pointer px-4 py-2 rounded-md bg-white text-black shadow-sm border border-orange-100 capitalize">
              {colorFilter}
            </li>
          </>
        )}
      </ul>
    </div>
  );
}
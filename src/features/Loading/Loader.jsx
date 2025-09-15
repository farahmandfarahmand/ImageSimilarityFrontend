import { LoaderIcon } from "react-hot-toast";

function Loader() {
  return (
    <div className="fixed inset-0 flex justify-center items-center bg-black bg-opacity-30 z-50">
      <div className="flex items-center gap-6 p-8 ">
        <LoaderIcon   className="w-16 h-16 animate-spin text-[#E151AF]" />
        <p className="text-4xl text-[#E151AF]">Loading ...</p>
      </div>
    </div>
  );
}

export default Loader;

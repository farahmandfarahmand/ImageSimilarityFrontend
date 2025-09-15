import axios from "axios";
import { useState, useRef } from "react";
import { HiSearch } from "react-icons/hi";
import { FaVideo } from "react-icons/fa";
import { FaMicrophoneAlt } from "react-icons/fa";
import { FaCameraRetro } from "react-icons/fa";
import Tags from "./ui/Tags/Tags";

function SearchList() {
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [activeTags, setActiveTags] = useState([]);
  const fileInputRef = useRef();

  // Function to receive active tags from Tags component
  const handleActiveTagsChange = (tagIds) => {
    setActiveTags(tagIds);
  };

  // Upload handler
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // Create a URL for the uploaded image to display it
    const imageUrl = URL.createObjectURL(file);
    setUploadedImage(imageUrl);

    // Get tag names from active tag IDs
    const tagNames = await getTagNames(activeTags);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("hashtags", JSON.stringify(tagNames)); // send selected hashtags

    setLoading(true);
    try {
      const res = await axios.post("http://localhost:8000/search/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResults(res.data);
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed!");
    } finally {
      setLoading(false);
    }
  };

  // Function to get tag names from IDs
  const getTagNames = async (tagIds) => {
    try {
      const response = await axios.get("http://localhost:8000/tags");
      const allTags = response.data;
      return allTags
        .filter(tag => tagIds.includes(tag.id))
        .map(tag => tag.name);
    } catch (error) {
      console.error("Error fetching tags:", error);
      return [];
    }
  };

  // Reusable Image grid with zoom effect
  const ImageGrid = ({ data }) => (
    <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-4">
      {data.map((item) => (
        <div
          key={item.image_id}
          className="relative group overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
        >
          <img
            src={item.object_url}
            alt={item.image_id}
            className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div
            className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300"
          />
          <div
            className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 
                       text-white text-xs p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          >
            {item.tags?.join(", ")}
            {item.ocr_text && ` | OCR: ${item.ocr_text}`}
            {item.score !== undefined && ` | Score: ${item.score.toFixed(2)}`}
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="flex flex-col items-center justify-center flex-grow bg-gray-80 p-4">
      {/* Image above search */}
      <div className="w-[500px] flex justify-center mb-6">
        <div className="rounded-[3rem] overflow-hidden">
          <img
            src="/iran14.png"
            alt="SCOXA Business Rose"
            className="w-full object-cover"
          />
        </div>
      </div>

      {/* Search Box */}
      <div className="flex w-full max-w-6xl text-5xl mb-4">
        <HiSearch className="text-[#0000FF] mt-2 ml-1 scale-x-[-1]" />
        <div className="relative w-full ml-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <input
            type="text"
            placeholder="جستجو کنید..."
            className="w-full p-3 rounded-2xl border text-2xl border-gray-300 shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
            style={{ fontFamily: "Calibri, b-nazanin, sans-serif" }}
          />
          <span
            className="absolute inset-y-0 right-3 flex items-center gap-4 cursor-pointer"
            onClick={() => fileInputRef.current.click()}
          >
            <FaCameraRetro size={20} className="text-[#05445E]" />
            <FaVideo size={20} className="text-[#05445E]" />
            <FaMicrophoneAlt size={20} className="text-[#05445E]" />
          </span>
        </div>
      </div>

      {/* Tags Component - Always under search box */}
      <div className="w-full max-w-6xl mb-6">
        <Tags onActiveTagsChange={handleActiveTagsChange} />
      </div>

      {/* Display uploaded image */}
      {uploadedImage && (
        <div className="mt-8 w-full max-w-4xl">
          <h2 className="text-xl font-semibold mb-3" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>
            تصویر آپلود شده
          </h2>
          <div className="flex justify-center">
            <img
              src={uploadedImage}
              alt="Uploaded"
              className="max-h-96 rounded-lg shadow-lg"
            />
          </div>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="mt-8">
          <img
            src="https://i.gifer.com/ZZ5H.gif"
            alt="Loading"
            className="w-16 h-16 mx-auto"
          />
          <p className="text-blue-600 text-xl mt-2" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>در حال پردازش...</p>
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="space-y-10 mt-8 w-full">
          {/* Faces */}
          {results.faces_results?.length > 0 && (
            <div>
              <h2
                className="text-xl font-semibold mb-3"
                style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}
              >
                👤 افراد سرشناس
              </h2>
              <ImageGrid data={results.faces_results} />
            </div>
          )}

          {/* OCR */}
          {results.ocr_results?.length > 0 && (
            <div>
              <h2
                className="text-xl font-semibold mb-3"
                style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}
              >
                📖 تطابق متنی  
              </h2>
              <ImageGrid data={results.ocr_results} />
            </div>
          )}

          {/* Tags */}
          {results.image_tag_results?.length > 0 && (
            <div>
              <h2
                className="text-xl font-semibold mb-3"
                style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}
              >
                🏷️ تطابق معنایی
              </h2>
              <ImageGrid data={results.image_tag_results} />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default SearchList;
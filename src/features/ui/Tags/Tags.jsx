import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { MdAddCircle } from "react-icons/md";
import { FaMinusCircle } from "react-icons/fa";

function Tags({ onActiveTagsChange }) {
  const [inputValue, setInputValue] = useState("");
  const [tags, setTags] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTags, setSelectedTags] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch data from API on mount
  useEffect(() => {
    fetchTags();
  }, []);

  // Notify parent component when selected tags change
  useEffect(() => {
    if (onActiveTagsChange) {
      onActiveTagsChange(selectedTags);
    }
  }, [selectedTags, onActiveTagsChange]);

  const fetchTags = () => {
    setLoading(true);
    axios
      .get("http://localhost:8000/tags")
      .then((res) => {
        setTags(res.data);
      })
      .catch((err) => {
        console.error("Error fetching tags:", err);
        // If API fails, use some default tags for testing
        setTags([{id: 1, name: "#AI"}, {id: 2, name: "#Search"}]);
        toast.error("Failed to fetch tags. Using default tags.");
      })
      .finally(() => {
        setLoading(false);
      });
  };

  // Toggle tag selection
  const toggleTagSelection = (tag) => {
    if (selectedTags.includes(tag.id)) {
      setSelectedTags(selectedTags.filter(id => id !== tag.id));
    } else {
      setSelectedTags([...selectedTags, tag.id]);
    }
  };

  // Add tag (POST to server)
  const addTag = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) {
      toast.error("Tag cannot be empty");
      return;
    }

    // Check if tag already exists (case insensitive)
    if (tags.some((tag) => tag.name.toLowerCase() === trimmed.toLowerCase())) {
      toast.error("Tag already exists");
      return;
    }

    // First try to add to server
    axios
      .post("http://localhost:8000/tags", { name: trimmed })
      .then((res) => {
        // Add the new tag to the list and select it automatically
        const newTag = res.data;
        setTags([...tags, newTag]);
        setSelectedTags([...selectedTags, newTag.id]);
        toast.success("Tag added successfully");
        setInputValue("");
        setIsModalOpen(false);
      })
      .catch((err) => {
        console.error("Error adding tag to server:", err);
        
        // If server fails, add locally for testing
        const newTag = {
          id: Date.now(), // temporary ID
          name: trimmed
        };
        setTags([...tags, newTag]);
        setSelectedTags([...selectedTags, newTag.id]);
        toast.success("Tag added locally (server unavailable)");
        setInputValue("");
        setIsModalOpen(false);
      });
  };

  // Remove tag (DELETE from server)
  const removeTag = (tagToRemove, e) => {
    e.stopPropagation(); // Prevent triggering the toggle selection
    
    if (!window.confirm(`Are you sure you want to delete the tag "${tagToRemove.name}"?`)) {
      return;
    }

    // First try to remove from server
    axios
      .delete(`http://localhost:8000/tags/${tagToRemove.id}`)
      .then(() => {
        // Remove the tag from both lists
        setTags(tags.filter((tag) => tag.id !== tagToRemove.id));
        setSelectedTags(selectedTags.filter(id => id !== tagToRemove.id));
        toast.success("Tag removed successfully");
      })
      .catch((err) => {
        console.error("Error removing tag from server:", err);
        // If server fails, remove locally
        setTags(tags.filter((tag) => tag.id !== tagToRemove.id));
        setSelectedTags(selectedTags.filter(id => id !== tagToRemove.id));
        toast.success("Tag removed locally (server unavailable)");
      });
  };

  // Handle Enter key in modal
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTag();
    }
  };

  return (
    <div className="flex p-4 bg-[#7EC8E3] w-full justify-between items-center rounded-lg">
      {/* Tags Section */}
      <div className="flex flex-wrap gap-2">
        {loading ? (
          <span className="text-gray-500 text-xl">Loading tags...</span>
        ) : tags.length === 0 ? (
          <span className="text-gray-500 text-xl">No tags yet. Click + to add some.</span>
        ) : (
          tags.map((tag) => (
            <div
              key={tag.id}
              onClick={() => toggleTagSelection(tag)}
              className={`text-lg shadow-md rounded-full px-3 py-1 flex items-center gap-2 cursor-pointer transition-all ${
                selectedTags.includes(tag.id)
                  ? "bg-blue-500 text-white"
                  : "bg-white text-black"
              }`}
            >
              {tag.name}
              <button
                onClick={(e) => removeTag(tag, e)}
                className="text-red-500 hover:text-red-700 text-sm font-bold"
                title="Remove tag"
              >
                <FaMinusCircle />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Add Tag Button */}
      <MdAddCircle
        onClick={() => setIsModalOpen(true)}
        className="text-[#0000FF] w-8 h-8 cursor-pointer hover:text-[#050A30]"
        title="Add new tag"
      />

      {/* Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-lg p-6 w-96 shadow-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-semibold mb-4 text-center" style={{fontFamily: 'BNazanin, Noto Naskh Arabic, sans-serif'}}>
              افزودن برچسب جدید
            </h2>
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="نام برچسب را وارد کنید..."
              className="border text-lg border-gray-300 rounded-lg p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-400"
              style={{ fontFamily: "Calibri, b-nazanin, sans-serif" }}
              autoFocus
            />
            <div className="flex justify-end gap-2 text-lg">
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg border hover:bg-gray-200"
                style={{ fontFamily: "Calibri, b-nazanin, sans-serif" }}
              >
                انصراف
              </button>
              <button
                onClick={addTag}
                className="px-4 py-2 rounded-lg hover:text-white bg-[#A0E7E5] text-black hover:bg-[#189AB4]"
                style={{ fontFamily: "Calibri, b-nazanin, sans-serif" }}
                disabled={!inputValue.trim()}
              >
                افزودن
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tags;
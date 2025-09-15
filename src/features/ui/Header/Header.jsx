import axios from "axios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";




function Header({activeTab,setActiveTab}) {

  const HandelActiveTab = (id) => {
    // console.log("Clicked", id);
    setActiveTab(Number(id));
  };

  const [data, setData] = useState([]);
  // const [isLoading, setIsLoading] = useState(false);

  // Fetch data from API
  useEffect(() => {
 
    axios
      .get("http://localhost:4000/tabData")
      .then((res) => {
        setData(res.data);
        // if (res.data.length > 0) {
        //   setActiveTab(Number(res.data[0].id));
        // }
      
      })
      .catch(() => {
        toast.error("Failed to fetch data");
       
      });
  }, []);

 
  return (
    <div className=" ">
      <div className="mb-4 bg-gray-100 shadow-inner  w-full   rounded-md  border-b-2 border-gray-200 dark:border-gray-700">
        <ul
          className="flex flex-wrap items-center justify-center   gap-24 -mb-px  font-medium text-center"
          id="default-tab"
          data-tabs-toggle="#default-tab-content"
          role="tablist"
        >
          {data.map((tab) => (
            <li key={tab.id} className="me-2" role="presentation">
              <button
                className={`inline-block  p-4  rounded-t-lg text-2xl border-b-4 ${
                  activeTab === (tab.id) ? " border-sky-800" : " border-transparent"
                }`}
                id="profile-tab"
                data-tabs-target="#profile"
                type="button"
                onClick={() => HandelActiveTab(tab.id)}
              >
                {tab.title}
              </button>
            </li>
          ))}
        </ul>
      </div>


    </div>
  );
}

export default Header;

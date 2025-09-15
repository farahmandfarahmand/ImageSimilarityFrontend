import { useState } from "react";
import "./App.css";
import Footer from "./features/ui/Footer/Footer";
import Header from "./features/ui/Header/Header";
import SearchList from "./features/SearchList";
import TopHeader from "./features/ui/Header/TopHeader";

function App() {
  const [activeTab, setActiveTab] = useState(null);

  return (
    <div className="flex flex-col relative min-h-screen min-w-80 max-w-full">
      <TopHeader />
      <div className="flex-grow p-4">
        <Header activeTab={activeTab} setActiveTab={setActiveTab} />
        <SearchList activeTab={activeTab} />
      </div>
      <Footer />
    </div>
  );
}

export default App;

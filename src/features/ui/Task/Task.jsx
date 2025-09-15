import Loader from "./Loader";
import TaskCardBody from "./TaskCardBody";
import TaskCardFooter from "./TaskCardFooter";

function Task({ data, isLoading, query }) {
  if (isLoading) return <Loader />;

  return (
    <div className="flex flex-col">
      {data.map((t) => {
        return (
          <div
            key={t.id}
            className="bg-white  rounded-md flex p-2 w-full h-full  text-lg mt-5"
          >
            <div className=" w-[23rem]  rounded-3xl  flex items-center justify-center ">
              <img
                src={t.imageUrl}
                alt="task1"
                // className={`${isShow===true ? "rounded-[2rem] w-full h-full object-cover p-2" : "hidden" }`}
                className="rounded-[2rem] w-full h-full object-cover p-2"
              />
            </div>
            <div className=" w-full  rounded-lg flex flex-col ">
              <TaskCardBody t={t} query={query} />
              <TaskCardFooter t={t} />
            </div>
          </div>
        );
      })}
      {/* <button onClick={()=>HandleClickTab()} className="bg-yellow-300 w-24 h-14 ml-5 rounded-md text-lg font-semibold p-1"> ❌   </button> */}
    </div>
  );
}

export default Task;

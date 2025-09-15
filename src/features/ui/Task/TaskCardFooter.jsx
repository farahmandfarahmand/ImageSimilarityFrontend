function TaskCardFooter({ t }) {
  return (
    <div className="flex  flex-col ">
      <span className=" w-1/2   flex gap-x-8 p-2">
        {Array.isArray(t.tags) &&
          t.tags.map((tag) => (
            <span key={tag} className="bg-slate-200 rounded-xl p-1">
              {tag}
            </span>
          ))}
      </span>
      <div className="flex justify-between p-1 items-center ">
        <span className="text-sm text-gray-500">
          {t.start && !isNaN(new Date(t.start))
            ? new Date(t.start).toLocaleDateString("en-US", {
                month: "short",
                year: "numeric",
                day: "numeric",
              })
            : "No date"}
        </span>
        {/* <button
          className={` p-1 rounded-lg  ${
            t.status === "Open"
              ? "bg-green-300"
              : t.status === "Closed"
              ? "bg-red-300"
              : "bg-yellow-300"
          }`}
        >
          {t.status}
        </button> */}
      </div>
    </div>
  );
}

export default TaskCardFooter;
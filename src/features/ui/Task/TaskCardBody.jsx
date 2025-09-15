import HighlightText from "../../HighlightText";

function TaskCardBody({ t, query }) {
  return (
    <div className="flex  ">
      <div className="flex flex-col p-2 gap-y-1 w-3/4">
        <span className="font-semibold text-xl  text-start">
          <HighlightText text={t.title} query={query} />
        </span>
        <span className="text-md text-gray-400 text-start">
          <HighlightText text={t.description} query={query} />
        </span>
      </div>
      <span className=" content-center items-center justify-center w-1/4 text-lg font-semibold ">
        {t.rate}
      </span>
    </div>
  );
}

export default TaskCardBody;

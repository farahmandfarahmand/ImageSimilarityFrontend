import HighlightText from "../../HighlightText";

function TextLoaded({ data,query }) {
  if (!data || data.length === 0) {
    return <div className="text-gray-500 text-2xl mt-5">
Please search for something</div>;
  }

  return (
    <div className="flex flex-col gap-y-5">
      {data.map((t) => (
        <div
          key={t.id}
          className="rounded-md flex p-2 w-82 h-82 bg-[#D4F1F4] ext-lg mt-5"
        >
          <span className="w-full text-3xl ml-8 rounded-3xl flex text-left">
       <HighlightText text={t.description} query={query} />
          </span>
        </div>
      ))}
    </div>
  );
}

export default TextLoaded;

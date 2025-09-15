function ImageLoaded({ data }) {
  if (!data || data.length === 0) {
    return <div className="text-gray-500 text-2xl mt-5">No images found</div>;
  }

  return (
    <div className="flex flex-wrap gap-x-5">
      {data.map((t) => (
        <div
          key={t.id}
          className="rounded-md flex p-2 w-82 h-82 text-lg mt-5"
        >
          <div className="flex-col w-[23rem] rounded-3xl flex items-center justify-center">
            <img
              src={t.imageUrl}
              alt={t.title || "image"}
              className="rounded-[2rem] w-full h-full object-cover p-2"
            />
            <span className="font-semibold">{t.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ImageLoaded;

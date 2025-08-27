

/**
 * A skeleton card shown while doctor data is loading.
 */
const SkeletonCard = () => {
  return (
    <div className="animate-pulse p-4 border rounded bg-background-card h-40 text-text-primary border-border-color shadow-md hover:shadow-lg transition-shadow duration-300 cursor-pointer flex flex-col gap-2 w-full max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl 2xl:max-w-2xl ">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 rounded-full bg-gray-200" />
        <div className="flex flex-col gap-1">
          <div className="w-24 h-4 bg-gray-200" />
          <div className="w-16 h-3 bg-gray-200" />
        </div>
      </div>
    </div>
  );
};

export default SkeletonCard;

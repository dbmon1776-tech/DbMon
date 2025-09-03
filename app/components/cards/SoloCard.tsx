interface ISoloCard {
  icon?: React.JSX.Element;
  title: string;
  info: string;
}
const SoloCard = ({ data }: { data: ISoloCard }) => {
  return (
    <section className="relative cursor-pointer group p-5 w-full bg-white flex gap-6  border-[1px] rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ease-in-out">
      <div className=" absolute top-0 left-0 w-full h-full "></div>
      <div className="z-2 flex flex-col">
        {data.icon && (
          <span className="p-2 relative flex w-fit items-center justify-center border-[1px] border-gray-100 rounded-lg bg-gray-100 overflow-hidden">
            <div className=" absolute top-0 left-0 h-full w-full z-[2] bg-white mix-blend-hard-light opacity-30"></div>
            {data.icon}
          </span>
        )}
      </div>
      <div className=" flex flex-col h-full">
        <h1 className=" text-base md:text-xl font-semibold tracking-wide">
          {data.title}
        </h1>
        <p className=" text-sm md:text-base z-2 text-gray-600 group-hover:text-black">
          {data.info}
        </p>
      </div>
    </section>
  );
};

export default SoloCard;

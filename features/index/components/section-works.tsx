import Image from "next-export-optimize-images/image";

export const SectionWorks = () => {
  return (
    <div className="px-6">
      <h2>WORKS</h2>
      <ul>
        <li className="grid grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, index) => {
            return (
              <div key={index}>
                <Image
                  src={`/images/works-img-0${index + 1}.jpg`}
                  width={320}
                  height={180}
                  alt=""
                  className="pointer-events-none aspect-3/2 h-full w-full object-cover select-none"
                />
              </div>
            );
          })}
        </li>
      </ul>
    </div>
  );
};

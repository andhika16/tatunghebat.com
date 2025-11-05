import Image from "next/image";

type Berita = {
    image?: string;
    date?: string;
    title?: string;
    excerpt?: string;
    link?: string;
};

const BeritaCard: React.FC<Berita> = ({
    image = "/images/default.jpg",
    date = "Tidak diketahui",
    title = "Judul Berita",
    excerpt = "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    link = "#",
}) => {
    return (
        <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden h-full flex flex-col">
            {/* Image Container */}
            <div className="relative h-48 overflow-hidden">
                {image ? (
                    <Image
                        src={image}
                        alt={title}
                        width={0}
                        height={0}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                ) : (
                    <div className="w-full h-full primary flex items-center justify-center">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="w-16 h-16 text-white opacity-50"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Content Container */}
            <div className="p-6 flex flex-col flex-grow">
                {/* Date */}
                <div className="flex items-center gap-2 mb-2">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4 text-gray-400"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    <p className="text-xs text-gray-500">{date}</p>
                </div>

                {/* Title */}
                <h4 className="font-semibold text-gray-800 mb-3 text-lg line-clamp-2 hover:text-blue-600 transition-colors">
                    {title}
                </h4>

                {/* Excerpt */}
                <p className="text-sm text-gray-600 mb-4 line-clamp-3 flex-grow">
                    {excerpt}
                </p>

                {/* Read More Link */}
                <a
                    href={link}
                    className="inline-flex items-center gap-1 text-blue-600 text-sm font-medium hover:text-blue-700 hover:gap-2 transition-all group"
                >
                    <span>Selengkapnya</span>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <line x1="5" y1="12" x2="19" y2="12" />
                        <polyline points="12 5 19 12 12 19" />
                    </svg>
                </a>
            </div>
        </div>
    );
};

export default BeritaCard
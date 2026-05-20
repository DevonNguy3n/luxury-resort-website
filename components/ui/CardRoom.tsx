import Link from 'next/link';

interface CardRoomProps {
  id: string;
  title: string;
  description: string;
  price: string;
  imageUrl?: string;
}

export default function CardRoom({ id, title, description, price, imageUrl }: CardRoomProps) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[4/3] bg-gray-200 overflow-hidden relative mb-4">
        {/* Placeholder for image */}
        <div className="absolute inset-0 bg-gray-300 group-hover:scale-105 transition-transform duration-500"></div>
      </div>
      <h3 className="text-xl font-light mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{description}</p>
      <div className="flex justify-between items-center">
        <p className="text-gray-900 font-medium">{price} <span className="text-sm font-normal text-gray-500">/ đêm</span></p>
        <Link href={`/rooms/${id}`} className="text-sm uppercase tracking-wider border-b border-gray-900 pb-0.5 hover:text-gray-600 hover:border-gray-600 transition-colors">
          Chi tiết
        </Link>
      </div>
    </div>
  );
}

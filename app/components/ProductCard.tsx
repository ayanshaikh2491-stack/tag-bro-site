import Image from 'next/image';
import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  return (
    <div className="product-card h-full flex flex-col">
      <div className="relative h-48 overflow-hidden">
        <Image
          src={product.image || '/placeholder.jpg'}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="font-semibold text-lg text-blue-900">{product.name}</h3>
            <p className="text-slate-500 text-sm">{product.category}</p>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold text-orange-600">${product.price}</p>
          </div>
        </div>
        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="mt-auto">
          <Link href={`/products/${product.id}`} className="cta-orange w-full text-center py-2">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
}
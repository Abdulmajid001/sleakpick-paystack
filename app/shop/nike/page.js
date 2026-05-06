import { getNikeProducts } from '@/app/_lib/api-products';
import { cacheLife, cacheTag } from 'next/cache';
import { Suspense } from 'react';
import ListSkeleton from '@/app/_components/ListSkeleton';
import ProductCard from '@/app/_components/ProductCard';

export default async function Page() {
    return (
        <Suspense fallback={<ListSkeleton />}>
            <NikeComp />
        </Suspense>
    );
}

async function NikeComp(){
    "use cache";
    cacheLife('minutes'); // Cache for 60 seconds
    cacheTag('nike-products');
    
    const products = await getNikeProducts();

    return (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 mt-12">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
} 
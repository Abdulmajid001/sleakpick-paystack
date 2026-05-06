import { getReebokProducts } from '@/app/_lib/api-products';
import { cacheLife, cacheTag } from 'next/cache';
import { Suspense } from 'react';
import ListSkeleton from '@/app/_components/ListSkeleton';
import ProductCard from '@/app/_components/ProductCard';

export default async function Page() {
    return (
        <Suspense fallback={<ListSkeleton />}>
            <ReebokComp />
        </Suspense>
    );
}

async function ReebokComp(){
    "use cache";
    cacheLife('minutes'); 
    cacheTag('reebok-products');

    const products = await getReebokProducts();

    return (
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 mt-12">
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
} 
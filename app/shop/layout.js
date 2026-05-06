import React from 'react'
import BrandNav from '../_components/BrandNav';

function layout({children}) {
  return (
    <section className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      <div className="text-center mb-5">
        {/* <h1 className="text-4xl md:text-5xl font-bold mb-4">Shop Our Collection</h1> */}
        <p className="max-w-2xl mx-auto text-2xl">
          Discover the latest sneakers and timeless classics from top brands.
        </p>
      </div>
      <BrandNav />  
      <div>
        {children}
      </div>
    </section>
  )
}

export default layout
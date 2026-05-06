import React from 'react'

function Heading({h, p, hClass, pClass }) {
  return (
    <header className="text-center mb-16">
      <h2 className={`text-3xl md:text-6xl font-bold mb-6 ${hClass}`}>
        {h}
      </h2>
      <h3 className={`text-2xl max-w-3xl mx-auto ${pClass}`}>
        {p}
      </h3>
    </header>
  )
}

export default Heading
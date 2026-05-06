import SplitTextBits from "../_components/SplitTextBits";

function Gallery() {
  return (
    <section className="max-w-[130rem] items-center mx-auto text-center py-[9.6rem] px-[2rem] md:px-[4.6rem]">
      <div className="flex flex-col gap-10 bg-brand-green text-white rounded-3xl py-[9rem] px-2 justify-center items-center lg:gap-12">
        <div className="max-w-[60rem]">
          <SplitTextBits
            text="A perfect sneaker store designed for you."
            className="text-6xl md:text-8xl text-brand-light font-semibold leading-snug tracking-wide"
            delay={100}
            duration={1}
            ease="power3.out"
            splitType="words"
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-100px"
          />
        </div>
        <p className="text-2xl md:text-3xl md:text-4xl">
          Choose your perfect fit, and place your order in just a few clicks.
        </p>
      </div>
    </section>
  );
}

export default Gallery;

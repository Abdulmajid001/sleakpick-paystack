
export default function SocialLinks({ socialArr = [] , position = "center" }) {
  return (
    <div className={`flex justify-${position} items-center gap-8 mt-6`}>
      {socialArr.map(( social, index ) => (
        <a
          key={index}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.label}
          className={`text-3xl sm:text-4xl
            transition-transform duration-200 ease-out 
            hover:scale-125 hover:drop-shadow-lg ${social.color || ""}`}
        >
          {social.icon}
        </a>
      ))}
    </div>
  );
}

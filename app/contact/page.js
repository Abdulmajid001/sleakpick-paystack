import ContactForm from "@/app/_components/ContactForm";
import { FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import SocialLinks from "../_components/SocialIcons";
import WhatsAppButton from "../_components/WhatsAppButton";

export const metadata = {
  title: "Contact",
};

const socials = [
  {
    icon: <FaInstagram />,
    href: "https://instagram.com/abdulmajid_hope",
    color: "hover:text-pink-500",
    label: "Instagram",
  },
  {
    icon: <FaXTwitter />,
    href: "https://x.com/MajidHope",
    color: "hover:text-sky-500",
    label: "X (Twitter)",
  },
];

export default function Page() {
  return (
    <div className="max-w-[120rem] mx-auto py-[9.6rem] md:pt-[12rem] px-[2rem] sm:px-[4.6rem]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 ">
        {/* Left Panel */}
        <div className="md:self-start flex flex-col justify-center space-y-6 text-gold-dark mb-6">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Reach Out Anytime, We&apos;re Here to Help!
          </h1>
          <p className="text-xl md:text-2xl">
            {" "}
            Have a question, request, or feedback? Reach out, we&apos;re here to
            answer all your questions about sizes, orders, and styles.
          </p>

          <div className="space-y-8 text-xl md:text-2xl">
            <div>
              <p className="font-semibold">Mobile No :</p>
              <p>+234 000 000 0000</p>
            </div>
          </div>
          <SocialLinks socialArr={socials} position="left" />
        </div>
        {/* Right Panel */}
        <ContactForm />
        <WhatsAppButton />
      </div>
      {/* <div className='max-w-5xl mx-auto py-[9.6rem]'>
        <h2 className="text-5xl font-bold mb-12">Things You Might Want to <span className='text-brand-blue'>Know</span></h2>
        <FaqAccordion items={faqItems} />
      </div> */}
    </div>
  );
}

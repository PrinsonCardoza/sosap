import ContactHero from '../components/contact/ContactHero';
import ContactInfoAndMap from '../components/contact/ContactInfoAndMap';
import MessageUsForm from '../components/contact/MessageUsForm';

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden bg-[#EDF5FF] pb-12 sm:pb-16">
      {/* Subtle Light-Opacity Industrial Backdrop across Contact page whitespace */}
      <img
        src="/images/bg-industrial-blueprint.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[560px] w-full object-cover object-bottom opacity-[0.18] mix-blend-multiply"
      />
      <div className="relative z-10">
        <ContactHero />
        <ContactInfoAndMap />
        <MessageUsForm />
      </div>
    </div>
  );
}

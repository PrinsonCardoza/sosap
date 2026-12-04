import SolutionsHero from '../components/solutions/SolutionsHero';
import SolutionsCatalog from '../components/solutions/SolutionsCatalog';

export default function SolutionsPage({ onNavigateContact }) {
  return (
    <div className="relative min-h-full overflow-hidden bg-[#EDF5FC]">
      {/* Subtle Light-Opacity Industrial Backdrop across lower page whitespace */}
      <img
        src="/images/bg-industrial-blueprint.jpg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[540px] w-full object-cover object-bottom opacity-[0.18] mix-blend-multiply"
      />
      <div className="relative z-10">
        <SolutionsHero />
        <SolutionsCatalog onNavigateContact={onNavigateContact} />
      </div>
    </div>
  );
}

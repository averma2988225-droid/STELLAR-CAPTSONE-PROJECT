import LandingHero from "@/components/landing/LandingHero";
import LandingNavbar from "@/components/landing/LandingNavbar";
import SignalBackgroundCanvas from "@/components/landing/SignalBackgroundCanvas";

const StellarLanding = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#050505] text-zinc-100">
      <SignalBackgroundCanvas />
      <div className="relative z-10 flex min-h-screen flex-col">
        <LandingNavbar />
        <LandingHero />
      </div>
    </div>
  );
};

export default StellarLanding;

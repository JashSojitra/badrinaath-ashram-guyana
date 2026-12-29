import Opening from "@/components/home/Opening";
import School from "@/components/home/School";
import Paths from "@/components/home/Paths";
import { ApplyBand, HanumanBand, LegacyBand, MurtiBand, PhotoDrift } from "@/components/home/Bands";
import RiverThread from "@/components/RiverThread";
import { WhatsOnLive as WhatsOn } from "@/components/Live";

// The home page is a short highlight reel. Every section hands off to its own page for detail.
export default function Home() {
  return (
    <>
      <Opening />
      <RiverThread>
        {/* appears by itself once staff add an event, notice or class in /admin */}
        <WhatsOn />
        <School />
        <Paths />
        <MurtiBand />
        <HanumanBand />
        <LegacyBand />
        <PhotoDrift />
        <ApplyBand />
      </RiverThread>
    </>
  );
}

import HeroSection from "@/components/Home/HeroSection";
import InvisalignSection from "@/components/Home/InvisalignSection";
import MisalignedTeeth from "@/components/Home/MisalignedTeeth";
import BeforeAfter from "@/components/Home/BeforeAfter";
import AlignerComparison from "@/components/Home/AlignerComparison";
import PatientReviews from "@/components/Home/PatientReviews";
import TreatmentEnquiry from "@/components/Home/TreatmentEnquiry";
import TreatmentsSection from "@/components/Home/TreatmentsSection";
import CMSSections from "@/components/CMS/CMSSections";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <InvisalignSection />
      <MisalignedTeeth />
      <BeforeAfter />
      <AlignerComparison />
      {/* <PatientReviews /> */}
      <TreatmentEnquiry />
      <TreatmentsSection />
      <CMSSections />
    </>
  );
}
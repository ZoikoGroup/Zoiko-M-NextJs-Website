import Benefits from "@/components/home/Benefits";
import FindPlan from "@/components/home/FindPlan";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import MembershipDial from "@/components/home/MembershipDial";
import Plans from "@/components/home/Plans";
import Questions from "@/components/home/Questions";
import SavingsStatement from "@/components/home/SavingsStatement";
import WhoRuns from "@/components/home/WhoRuns";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Benefits />
      <MembershipDial />
      <SavingsStatement />
      <Plans />
      <HowItWorks />
      <WhoRuns />
      <Questions />
      <FindPlan />
    </>
  );
}

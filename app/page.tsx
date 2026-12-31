import type { Metadata } from "next";
import Benefits from "@/components/home/Benefits";
import FindPlan from "@/components/home/FindPlan";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import MembershipDial from "@/components/home/MembershipDial";
import Plans from "@/components/home/Plans";
import Questions from "@/components/home/Questions";
import SavingsStatement from "@/components/home/SavingsStatement";
import WhoRuns from "@/components/home/WhoRuns";

/** Approved search copy. `absolute` keeps the site-wide title suffix off. */
export const metadata: Metadata = {
  title: { absolute: "Zoiko M. | One Membership for Everyday Savings" },
  description:
    "Zoiko M. is a lifestyle membership from Zoiko Group designed to help you save on groceries, gas, rides, mobile plans and home internet. Preview benefits.",
};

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

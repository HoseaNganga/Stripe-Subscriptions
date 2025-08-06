"use client";
import WelcomeHeader from "./components/WelcomeHeader";
import { useCandidateProfileQuery } from "@/services";

const Products = () => {
  const { data: candidateData, isLoading } = useCandidateProfileQuery();
  return (
    <div className="lg:mb-[100px]">
      <div className="lg:px-[20px] lg:pt-[49px] sm:pt-[25px] sm:pr-[24px] sm:pl-[24px]">
        <WelcomeHeader
          isLoading={isLoading}
          firstName={candidateData?.first_name || "User"}
        />
      </div>
    </div>
  );
};

export default Products;

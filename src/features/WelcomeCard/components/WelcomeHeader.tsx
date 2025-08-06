const WelcomeHeader = ({
  isLoading,
  firstName,
}: {
  isLoading: boolean;
  firstName?: string;
}) => (
  <div className="mb-[16px] lg:mb-[32px]">
    <h1 className="font-Inter text-[20px] lg:text-[30px] text-[#464343] mb-[3px] font-semibold">
      Welcome {isLoading ? "User," : `${firstName}`}
    </h1>
    <p className="font-Inter text-[14px] lg:text-[18px] text-[#8C9199] font-medium">
      Today is a good day to complete your scenarios.
    </p>
  </div>
);

export default WelcomeHeader;

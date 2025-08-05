import SignupForm from "@/app/features/auth/candidate/Signup/SignupForm";
import SignupSocialMedia from "@/app/features/auth/candidate/Signup/SignupSocialMedia";

const page = () => {
  return (
    <div className="flex justify-center items-center  p-4 w-full min-h-screen ">
      <div className="flex flex-col w-[430px] md:w-[450px] shadow-xl p-4 rounded-lg bg-gray-50 ">
        <SignupForm />
        <SignupSocialMedia />
      </div>
    </div>
  );
};

export default page;

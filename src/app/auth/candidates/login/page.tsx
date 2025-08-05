import SignInForm from "@/app/features/auth/candidate/Signin/SigninForm";
import SigninSocialMedia from "@/app/features/auth/candidate/Signin/SigninSocialMedia";

const page = () => {
  return (
    <div className="flex justify-center items-center  p-4 w-full min-h-screen ">
      <div className="flex flex-col w-[430px] md:w-[450px] shadow-xl p-4 rounded-lg bg-gray-50 ">
        <SignInForm />
        <SigninSocialMedia />
      </div>
    </div>
  );
};

export default page;

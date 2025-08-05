"use client";
import { Button } from "@/components/Button";
import { useCandidateLogin } from "@/hooks";

export default function Home() {
  const { isLoading, login } = useCandidateLogin();

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="container flex flex-col justify-center items-center gap-2 px-5 max-w sm:max-w-md md:max-w-lg lg:max-w-xl">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold">
            Let&apos;s Get Started
          </h1>
        </div>
        <div className="text-center pb-4">
          <p className="text-sm sm:text-sm md:text-md lg:text-lg text-stone-500 font-medium">
            Are you creating a new workspace or you are joining as a candidate?
          </p>
        </div>

        <div className="flex flex-col w-full mt-4">
          <Button
            type="button"
            onClick={login}
            isLoading={isLoading}
            variant="primary"
            className="text-sm sm:text-sm md:text-md font-semibold mb-4 w-full hover:bg-blue-600 hover:text-slate-100"
            aria-label="Join as a Candidate"
          >
            Join As A Candidate
          </Button>
        </div>
      </div>
    </div>
  );
}

"use client";
import { Button } from "@/components/Button";
import { useCandidateCodeVerification } from "@/hooks";

const ConfirmPassword = () => {
  const {
    code,
    inputRefs,
    handleInputChange,
    handleKeyDown,
    handlePaste,
    handleSubmit,
    isPending,
  } = useCandidateCodeVerification();

  return (
    <div className="flex items-center justify-center w-full min-h-screen ">
      <div className=" flex flex-col items-center justify-center">
        <div className="flex flex-col px-3 md:px-0">
          <h1 className="font-bold text-2xl md:text-3xl mb-2 text-stone-800">
            Verification
          </h1>
          <p className="text-sm md:text-md  mt-2  text-start text-stone-400 font-normal mb-4 md:mb-6">
            Enter the 6 digits code that you received on your email.
          </p>
          <div className="flex flex-col items-center justify-center mt-4">
            <div
              style={{ display: "flex", justifyContent: "center", gap: "10px" }}
            >
              {code.map((digit, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleInputChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  style={{
                    width: "50px",
                    height: "50px",
                    textAlign: "center",
                    fontSize: "20px",
                    borderRadius: "7px",
                    border: "1px solid #9BADCA",
                  }}
                />
              ))}
            </div>
            <div className="flex gap-4 mt-12">
              <Button
                variant="primary"
                className="hover:bg-blue-600 hover:text-slate-100"
                type="submit"
                size="xl2"
                isLoading={isPending}
                disabled={isPending || code.some((char) => !char)}
                onClick={handleSubmit}
              >
                Continue
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPassword;

import {
  useRef,
  useState,
  useEffect,
  ChangeEvent,
  ClipboardEvent,
  KeyboardEvent,
} from "react";

export const useVerificationCodeInput = ({
  length = 6,
  autoFocus = true,
}: {
  length?: number;
  autoFocus?: boolean;
}) => {
  const [code, setCode] = useState<(string | number)[]>(Array(length).fill(""));
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useEffect(() => {
    if (autoFocus && inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, [autoFocus]);

  const handleInputChange = (
    e: ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const { value } = e.target;

    if (/^[a-zA-Z0-9]$/.test(value)) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);

      if (index < length - 1 && inputRefs.current[index + 1]) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace") {
      if (code[index] !== "") {
        setCode((prev) => {
          const temp = [...prev];
          temp[index] = "";
          return temp;
        });
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        setCode((prev) => {
          const temp = [...prev];
          temp[index - 1] = "";
          return temp;
        });
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text");

    if (new RegExp(`^[a-zA-Z0-9]{${length}}$`).test(pastedData)) {
      const chars = pastedData.split("");
      setCode(chars);
    } else {
      alert(`Pasted text must be exactly ${length} alphanumeric characters`);
    }
  };

  return {
    code,
    setCode,
    inputRefs,
    handleInputChange,
    handleKeyDown,
    handlePaste,
  };
};

import Link from "next/link";
import { ReactNode } from "react";

interface NavigationIconProps {
  href: string;
  isActive: boolean;
  children: ReactNode;
  label: string;
}

export const NavigationIcon = ({
  href,
  isActive,
  children,
  label,
}: NavigationIconProps) => {
  return (
    <Link href={href}>
      <div className="flex gap-1 items-center flex-col hover:scale-110 transition duration-100 group">
        {children}
        <h3
          className={`text-[15px] font-medium ${
            isActive
              ? "text-[#5386E4] group-hover:text-[#5386E4]"
              : "text-[#898686] group-hover:text-[#4a4a4a]"
          }`}
        >
          {label}
        </h3>
      </div>
    </Link>
  );
};

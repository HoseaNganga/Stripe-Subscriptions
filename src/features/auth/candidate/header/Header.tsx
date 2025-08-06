import Image from "next/image";
import Logo from "@/assets/stripelogo.jpeg";
import Link from "next/link";
import HeaderIcons from "./HeaderIcons";

export default function Header() {
  return (
    <nav className="min-w-full bg-white border-b-2 sticky top-0 z-[9999] ">
      <div className="flex justify-between items-center p-4 min-w-full ">
        <div className="flex justify-center items-center">
          <Link href="/welcome">
            <Image src={Logo} width={25} height={60} alt="Job Simulator Logo" />
          </Link>
        </div>
        <div>
          <HeaderIcons />
        </div>
      </div>
    </nav>
  );
}

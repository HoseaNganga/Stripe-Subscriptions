import { usePathname } from "next/navigation";

export const useNavigation = () => {
  const pathName = usePathname();

  const isActive = (path: string) => pathName === path;

  return { isActive };
};

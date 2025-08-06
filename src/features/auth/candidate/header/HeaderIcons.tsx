"use client";
import DesktopNavigation from "./DesktopNavigation";

export default function HeaderIcons() {
  return (
    <div className="flex flex-col">
      <div className="flex sm:gap-[14px] lg:gap-[10px] cursor-pointer pt-[8px]">
        <DesktopNavigation />
      </div>
    </div>
  );
}

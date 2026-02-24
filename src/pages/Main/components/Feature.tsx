import type { ReactNode } from "react";

type FeatureProp = {
  title:string;
  subtitle:string;
  children:ReactNode;
}
 
function Features({ title, subtitle, children }: FeatureProp) {
  return (
    <div className="flex gap-3 items-center justify-between">
      {children}
      <div className="flex flex-col gap-px items-start text-[14px]">
        <div className="font-semibold">{title}</div>
        <div className="text-black/60">{subtitle}</div>
      </div>
    </div>
  )
}

export default Features
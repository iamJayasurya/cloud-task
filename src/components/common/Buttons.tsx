import { ReactNode } from "react";

const buttonStyles = {
  type1: "bg-[#141414] text-white hover:bg-[#A95D32]",
  type2: "bg-[#141414] text-white hover:bg-[#A95D32]",
  type3: "border border-[#D8D8D8] bg-white text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-white uppercase",
};

type ButtonProps = {
  link?: string;
  text: string;
  type?: keyof typeof buttonStyles;
  className?: string;
  icon?:ReactNode;
};

export default function Button({
  link = "#",
  text,
  type = "type1",
  icon,
  className = "",
}: ButtonProps) {
  const styles = buttonStyles[type];

  return (
    <a
      href={''}
      aria-label={`Link to ${text}`}
      className={`group inline-flex items-center justify-center gap-2 rounded-sm px-5 py-[10px] font-semibold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      {text}
      {icon ? <span className="transition-transform duration-200 group-hover:translate-x-1">{icon}</span> : ""}
    </a>
  );
}

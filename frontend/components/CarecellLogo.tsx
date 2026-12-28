import Image from "next/image";

type CarecellLogoProps = {
  size?: "regular" | "small" | "mark";
  className?: string;
};

export function CarecellLogo({ size = "regular", className = "" }: CarecellLogoProps) {
  const classes = ["carecellLogo", `carecellLogo--${size}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes}>
      <Image
        className="carecellLogoMark"
        src="/carecell-mark.svg"
        alt=""
        aria-hidden="true"
        width={465}
        height={495}
      />
      {size !== "mark" && (
        <span className="carecellLogoType">
          <span className="carecellLogoName">
            Care<span className="carecellLogoCell">cell</span>
          </span>
          <span className="carecellLogoDescriptor">DIAGNOSTICS</span>
        </span>
      )}
    </span>
  );
}

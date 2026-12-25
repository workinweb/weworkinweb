import { DotLottieReact } from "@lottiefiles/dotlottie-react";
import { useEffect, useState, type CSSProperties } from "react";

interface LottieReactProps {
  src: string;
  className?: string;
  autoplay?: boolean;
  loop?: boolean;
  speed?: number;
  style?: CSSProperties;
}

function LottieReact({
  src,
  className = "w-full h-full",
  autoplay = true,
  loop = true,
  speed = 1,
  style,
}: LottieReactProps) {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return (
    <DotLottieReact
      src={src}
      className={className}
      autoplay={autoplay && !reduceMotion}
      loop={loop && !reduceMotion}
      speed={speed}
      style={style}
    />
  );
}

export default LottieReact;

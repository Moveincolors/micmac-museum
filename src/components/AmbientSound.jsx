import { useEffect } from "react";
export default function AmbientSound({ src }) {
  useEffect(() => {
    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.2;
    audio.play();
    return () => audio.pause();
  }, [src]);
  return null;
}

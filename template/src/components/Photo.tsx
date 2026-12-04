import { staticFile } from "remotion";
import type React from "react";

/** Background style for a round profile photo from public/ (e.g. "people/emily-carter.jpg"). */
export const photoBg = (file: string): React.CSSProperties => ({
  backgroundImage: `url(${staticFile(file)})`,
  backgroundSize: "cover",
  backgroundPosition: "center",
});

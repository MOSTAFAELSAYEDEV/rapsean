import "./MeltImage.css";
import noiseSvg from "../assets/img2/noise.svg";

export default function MeltImage({ src, alt = "melt effect", width = "auto", className = "" }) {
  return (
    <div 
      className={`melt ${className}`} 
      style={{ 
        width: width === "auto" ? "auto" : width,
        "--noise-url": `url(${noiseSvg})`
      }}
    >
      <img src={src} alt={alt} />
    </div>
  );
}

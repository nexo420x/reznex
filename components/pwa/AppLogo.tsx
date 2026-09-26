import Image from "next/image";
export default function AppLogo() {
  return <span className="app-logo"><Image src="/logo.png" alt="Reznex" width={1536} height={1024} unoptimized priority/></span>;
}

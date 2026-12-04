import Image from "next/image";
import Link from "next/link";

export function BrandMark() {
  return (
    <Link className="wordmark" href="/" aria-label="Emexa Labs home">
      <Image
        className="wordmark-logo"
        src="/images/logo/emexalabs-mark.webp"
        alt=""
        aria-hidden="true"
        width={696}
        height={380}
      />
      <span className="wordmark-name">EMEXA LABS</span>
    </Link>
  );
}

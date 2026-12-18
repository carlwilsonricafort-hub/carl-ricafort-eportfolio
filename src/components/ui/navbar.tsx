import Link from "next/link";
import Image from "next/image";
import { getJSONData } from "@/lib/serverUtils";
import { NavbarLinks } from "./navbarLinks";

export default async function Navbar() {
  const data = await getJSONData();

  return (
    <header className="fixed top-0 z-50 w-full bg-white shadow-sm dark:bg-gray-950">
      <div className="container max-w-5xl mx-auto flex h-[4.5rem] items-center justify-between py-2 px-4 md:px-6">
        <Link href="/" className="flex items-center" prefetch={false}>
          <Image
            src="/assets/logo.png"
            height={60}
            width={60}
            sizes="60px"
            priority
            alt={"Carl Wilson U. Ricafort logo"}
            className="dark:invert"
          />
        </Link>
        <NavbarLinks links={data.visual.navbar.links} />
      </div>
    </header>
  );
}

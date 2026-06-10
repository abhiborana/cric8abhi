import Image from "next/image";
import Link from "next/link";

const Navbar = () => {
  return (
    <header className="bg-secondary text-primary py-4 px-6 sticky top-0 z-50 shadow-md flex items-center gap-4">
      <Image
        src="/avatar.png"
        alt="Cric8abhi"
        width={32}
        height={32}
        className="rounded-full"
      />
      <Link href="/" className="text-lg font-bold">
        Cric8Abhi
      </Link>
    </header>
  );
};

export default Navbar;

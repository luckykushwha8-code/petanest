import Link from "next/link";
import { Flower2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-petal px-4 text-center">
      <div>
        <Flower2 className="mx-auto h-16 w-16 text-blush" />
        <h1 className="mt-4 font-display text-5xl font-bold text-wine">This stem has wilted</h1>
        <p className="mx-auto mt-3 max-w-md text-ink/65">
          The page you are looking for is not in bloom. Head back to the shop for something fresh.
        </p>
        <Link
          href="/"
          className="mt-7 inline-block rounded-full bg-rose px-6 py-3 font-semibold text-white transition hover:bg-wine"
        >
          Back to the shop
        </Link>
      </div>
    </div>
  );
}

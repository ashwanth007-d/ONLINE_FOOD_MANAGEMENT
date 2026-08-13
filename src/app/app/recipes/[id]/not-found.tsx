import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream dark:bg-charcoal px-4">
      <div className="text-center">
        <p className="text-6xl mb-4">🥗</p>
        <h1 className="font-display text-3xl font-semibold mb-2">Page not found</h1>
        <p className="text-charcoal-muted dark:text-cream/60 mb-6">
          This recipe or page doesn&apos;t exist.
        </p>
        <Link href="/app/recipes">
          <Button>Browse Recipes</Button>
        </Link>
      </div>
    </div>
  );
}

import { Suspense } from "react";
import RecipesClient from "./RecipeClient";
import { SkeletonCard } from "@/app/skeleton/SkeletonCard";

export default function RecipesPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-5 py-10 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      }
    >
      <RecipesClient />
    </Suspense>
  );
}

import { Suspense } from "react";
import PostClient from "./PostClient";

export default async function Page({ params }) {
  const { slug } = await params;

  return (
    <Suspense fallback={<div className="min-h-[70vh] bg-[#F6F2EA]" />}>
      <PostClient slug={decodeURIComponent(String(slug || ""))} />
    </Suspense>
  );
}

import { Suspense } from "react";
import Landing from "./landing";

export default function BlogPage() {
  return (
    <Suspense fallback={<div>Loading blog...</div>}>
      <Landing />
    </Suspense>
  );
}

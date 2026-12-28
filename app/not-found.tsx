import { PageTransition } from "@/components/page-transition";
import { EmptyFlat } from "@/components/not-found/empty-flat";

export default function NotFound() {
  return (
    <PageTransition>
      <EmptyFlat />
    </PageTransition>
  );
}

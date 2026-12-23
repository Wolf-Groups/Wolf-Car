import { notFound } from "next/navigation";

/** Any address no page answers to: the site's own "not found" page (../not-found.tsx), with a real 404. */
export default function UnknownPage() {
  notFound();
}

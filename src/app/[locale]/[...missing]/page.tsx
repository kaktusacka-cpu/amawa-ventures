import { notFound } from "next/navigation";

/** Any other address under a language shows the "page not found" screen of that language. */
export default function MissingPage() {
  notFound();
}

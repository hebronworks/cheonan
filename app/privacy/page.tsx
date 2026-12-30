import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { privacy } from "@/content/policies";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `${privacy.title} | ${site.firmName}` };

export default function Page() {
  return <PolicyPage {...privacy} />;
}

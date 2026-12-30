import type { Metadata } from "next";
import { PolicyPage } from "@/components/PolicyPage";
import { disclaimer } from "@/content/policies";
import { site } from "@/content/site";

export const metadata: Metadata = { title: `${disclaimer.title} | ${site.firmName}` };

export default function Page() {
  return <PolicyPage {...disclaimer} />;
}

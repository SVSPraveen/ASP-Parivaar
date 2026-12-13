import type { Metadata } from "next";
import DownloadClient from "@/components/DownloadClient";

export const metadata: Metadata = {
  title: "Download App",
  description:
    "Stay connected with the ASP Parivaar Android App for donations, event updates, and volunteer history.",
};

export default function DownloadPage() {
  return <DownloadClient />;
}

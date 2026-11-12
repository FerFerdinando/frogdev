import type { Metadata } from "next";
import { Dashboard } from "@/components/dashboard/Dashboard";

export const metadata: Metadata = {
  title: "Proyek",
  description: "Daftar proyek Frogdev.",
};

export default function WorkPage() {
  return <Dashboard />;
}

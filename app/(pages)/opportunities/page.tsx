// src/app/opportunities/page.tsx
import { redirect } from "next/navigation";

export default function OpportunitiesPage() {
  redirect("/explore");
  return null;
}
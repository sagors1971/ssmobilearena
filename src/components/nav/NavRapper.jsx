import { cookies } from "next/headers";
import Navbar from "@app/components/nav/Navbar";

export default function Navbar() {
  const cookieStore = cookies();
  const compareList = cookieStore.get("compareList")?.value;
  const initialCompare = compareList ? JSON.parse(compareList) : [];

  return <Navbar initialCompare={initialCompare} />;
}

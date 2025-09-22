// "use server";
// import { cookies } from "next/headers";

// export async function addToCompare(item) {
//   const cookieStore = cookies();
//   const existing = cookieStore.get("compareList")?.value;
//   const list = existing ? JSON.parse(existing) : [];

//   if (list.find(i => i.id === item.id)) return;
//   if (list.length >= 3) return;

//   cookieStore.set("compareList", JSON.stringify([...list, item]), { path: "/" });
// }

// export async function removeFromCompare(id) {
//   const cookieStore = cookies();
//   const existing = cookieStore.get("compareList")?.value;
//   const list = existing ? JSON.parse(existing) : [];

//   cookieStore.set("compareList", JSON.stringify(list.filter(i => i.id !== id)), { path: "/" });
// }

// export function getCompareList() {
//   const cookieStore = cookies();
//   const existing = cookieStore.get("compareList")?.value;
//   return existing ? JSON.parse(existing) : [];
// }

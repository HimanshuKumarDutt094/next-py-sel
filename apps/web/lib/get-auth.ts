// app/lib/getAuthStatus.js
interface Status{
  authenticated:boolean,
  user?:any
}
export async function getAuthStatus() {
  const res = await fetch("http://localhost:8000/status/", {
    method: "GET",
    credentials: "include", // Important: send cookies
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store", // Always fresh
  });
  const data=await res.json()
console.log(`res is `,data);

  if (!res.ok) {
    return { authenticated: false };
  }

  return data as unknown as Status;
}

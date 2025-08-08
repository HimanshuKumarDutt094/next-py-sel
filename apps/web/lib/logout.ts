"use server"

import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const logout=async ()=>{
const cookieStore=await cookies()
console.log("cookies---",cookieStore.getAll());

cookieStore.delete("csrftoken")
cookieStore.delete("sessionid")
redirect("/")

}
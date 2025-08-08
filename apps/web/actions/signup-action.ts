"use server";

import { revalidatePath } from "next/cache";
import { cookies as nextCookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

type CookieOptions = {
  name: string;
  value: string;
  path?: string;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "strict" | "lax" | "none";
  maxAge?: number;
};

const signupSchema = z.object({
  name: z.string().min(1, "Name is required."),
  dob: z.string().refine((val) => !isNaN(new Date(val).getTime()), "Date of birth is required and must be a valid date."),
  about: z.string().nullable().optional(),
  age: z.string().transform(val => parseInt(val, 10)).refine(val => val > 0, "Age is required and must be a positive number."),
});

export const signupAction = async (d: FormData): Promise<void> => {
  const formDataObject = Object.fromEntries(d.entries());
  const parsed = signupSchema.safeParse(formDataObject);

  if (!parsed.success) {
    console.log('error');
    
    // Throw to stop execution, handle error on client
  }

  try {
    const res = await fetch("http://localhost:8000/signup/", {
      method: "POST",
      body: d,
      credentials: "include",
    });

    const setCookieHeader = res.headers.get("set-cookie");
    const cookieStore = await nextCookies();

    if (setCookieHeader) {
      const cookieParts = setCookieHeader.match(/(?:[^,]+(?:expires=[^,]+)?)(?=,|$)/gi);

      for (const cookieStr of cookieParts || []) {
        const parts = cookieStr.split(";").map(p => p.trim());
        const [nameValue] = parts;
        if (!nameValue) continue;

        const [name, value] = nameValue.split("=");
        if (!name || !value) continue;

        const attrs: { [key: string]: any } = {};
        parts.slice(1).forEach(attr => {
          const [k, v] = attr.split("=");
          if (k) attrs[k.toLowerCase()] = v || true;
        });

        const cookieOptions: CookieOptions = {
          name,
          value,
          path: attrs.path || "/",
          httpOnly: !!attrs.httponly,
          secure: !!attrs.secure,
          sameSite: (attrs.samesite as CookieOptions["sameSite"]) || "lax",
          maxAge: attrs["max-age"] ? parseInt(attrs["max-age"], 10) : undefined,
        };
        cookieStore.set(cookieOptions);
      }
    }

    if (!res.ok) {
      // You can throw error to be caught client-side, or just throw a generic error
      throw new Error("Signup request failed");
    }

    revalidatePath("/");

  } catch (e) {
    // Rethrow error to client or log as needed
    throw e;
  }

  redirect("/");
};

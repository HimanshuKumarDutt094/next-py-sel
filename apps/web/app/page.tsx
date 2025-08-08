"use client"
import { signupAction } from "@/actions/signup-action"
import { AuthContext } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/dashboard-layout"
import { logout } from "@/lib/logout"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import { Textarea } from "@workspace/ui/components/textarea"
import Form from "next/form"
import { use } from "react"

export default function Page() {
  const authenticated = use(AuthContext);
  if (authenticated) {
    return (
      <div className="min-h-svh">
        <div className="flex justify-end p-4">
          <Button onClick={logout}>Logout</Button>
        </div>
        <DashboardLayout />
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-svh">
      <div className="flex flex-col items-center justify-center gap-4">
        <h1 className="text-2xl font-bold">Hello Selenium!</h1>
        <Form action={signupAction} className="flex flex-col gap-3">
          <Input name="name" placeholder="enter your full name" required />
          <Input type="number" name="age" placeholder="enter your age" min={18} max={100} />
          <Textarea rows={4} name="about" placeholder="enter a brief about yourself" />
          <Input type="date" name="dob" placeholder="enter your dob" />
          <Button type="submit"> Signup</Button>
        </Form>
      </div>
    </div>
  );
}

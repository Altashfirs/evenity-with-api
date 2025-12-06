"use client"

import Link from 'next/link'
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { useState } from 'react';
import { signIn } from "next-auth/react";
import { redirect } from 'next/navigation';

export default function LoginPage() {
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: any) => {
    e.preventDefault()
    setLoading(true)

    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });


    if (res?.error) {
      setError(res.error)
    } else {
      redirect("/dashboard")
    }

    setLoading(false)
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-[500px]">
        <Card>
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>
              Enter your information below to create your account
            </CardDescription>

            {error && <CardDescription className="text-red-600">Credentials doesn't match</CardDescription>
            }
          </CardHeader>
          <CardContent>
            <form method="post" onSubmit={handleLogin}>
              <FieldGroup>
                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input autoFocus={true} required type="email" name="email" placeholder="email..." />
                </Field>

                <Field>
                  <FieldLabel>Password</FieldLabel>
                  <Input required type="password" name="password" placeholder="password..." />
                </Field>
                <Field>
                  <Button type="submit" disabled={loading} className="cursor-pointer">{loading ? "Loading..." : "Login"}</Button>
                </Field>
                <Field>
                  <FieldDescription className="px-6 text-center">
                    Doesn't have an account? <Link href="/auth/register">Sign Up</Link>
                  </FieldDescription>
                </Field>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    </div >
  )
}

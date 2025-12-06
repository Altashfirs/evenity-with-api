"use client"

import Link from 'next/link'
import { registerAction } from "@/app/actions/register";
import { Field, FieldDescription, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button"
import { useActionState, useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
export default function RegisterPage() {
  const [state, formAction, isPending] = useActionState(registerAction, {
    success: false,
    message: ""
  })
  const [passwordInput, setPasswordInput] = useState("");
  const [confirmPasswordInput, setConfirmPasswordInput] = useState("");

  const isConfirmPasswordMatch = () => {
    return passwordInput === confirmPasswordInput
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="w-[500px]">
        <Card>
          <CardHeader>
            <CardTitle>Create an account</CardTitle>
            <CardDescription>
              Enter your information below to create your account
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction}>
              <FieldGroup>
                <Field>
                  <FieldLabel>Name</FieldLabel>
                  <Input autoFocus={true} required type="text" name="name" placeholder="name..." />
                </Field>

                <Field>
                  <FieldLabel>Email</FieldLabel>
                  <Input required type="email" name="email" placeholder="email..." />
                </Field>

                <Field>
                  <FieldLabel>Password</FieldLabel>
                  <Input required type="password" onChange={(e) => { setPasswordInput(e.target.value) }} name="password" placeholder="password..." />
                </Field>
                <Field>
                  <FieldLabel>Confirm Password</FieldLabel>
                  <Input type="password" onChange={(e) => { setConfirmPasswordInput(e.target.value) }} name="confirm-password" placeholder="confirm password..." />
                  {(!isConfirmPasswordMatch()) && (
                    <FieldDescription className="text-red-600">Confirm password doesn't equal</FieldDescription>
                  )}
                </Field>
                <Field>
                  <Button type="submit" className="cursor-pointer" disabled={isPending || !isConfirmPasswordMatch()}>Register</Button>
                </Field>
                <Field>
                  <FieldDescription className="px-6 text-center">
                    Already have an account? <Link href="/auth/login">Sign in</Link>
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

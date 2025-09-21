"use client";

import React from "react";
import { z } from "zod";
import Link from "next/link";
import Image from "next/image";
import { toast } from "sonner";
import { auth } from "@/firebase/client";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { signIn, signUp } from "@/lib/actions/auth.action";
import FormField from "./FormField";

type FormType = "sign-in" | "sign-up";

const authFormSchema = (type: FormType) =>
  z.object({
    name: type === "sign-up" ? z.string().min(3, "Name must be at least 3 characters") : z.string().optional(),
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
  });

const AuthForm: React.FC<{ type: FormType }> = ({ type }) => {
  const router = useRouter();
  const formSchema = authFormSchema(type);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      if (type === "sign-up") {
        const { name = "", email, password } = data;
        const userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        const result = await signUp({
          uid: userCredential.user.uid,
          name,
          email,
          password,
        });

        if (!result.success) {
          toast.error(result.message ?? "Failed to sign up");
          return;
        }

        toast.success("Account created successfully!");
        // Automatically sign in the user after successful sign up
        try {
          const signInResult = await signInWithEmailAndPassword(auth, email, password);
          const idToken = await signInResult.user.getIdToken();
          
          if (idToken) {
            const signInResponse = await signIn({
              email,
              idToken,
            });

            if (signInResponse.success) {
              toast.success("Signed in successfully!");
              window.location.href = "/";
            } else {
              toast.error("Account created but sign in failed. Please sign in manually.");
              router.push("/sign-in");
            }
          }
        } catch (signInError) {
          console.error("Auto sign-in failed:", signInError);
          toast.success("Account created successfully! Please sign in.");
          router.push("/sign-in");
        }
      } else {
        const { email, password } = data;
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        const idToken = await userCredential.user.getIdToken();
        if (!idToken) {
          toast.error("Sign in failed. Please try again.");
          return;
        }

        const result = await signIn({
          email,
          idToken,
        });

        if (!result.success) {
          toast.error(result.message ?? "Sign in failed");
          return;
        }

        toast.success("Signed in successfully.");
        // Add a small delay to ensure session cookie is set before redirect
        setTimeout(() => {
          window.location.href = "/";
        }, 500);
      }
    } catch (error: unknown) {
      console.error(error);
      let message = "There was an error during authentication. Please try again.";
      
      if (error && typeof error === "object" && "code" in error) {
        const firebaseError = error as { code?: string; message?: string };
        
        switch (firebaseError.code) {
          case "auth/user-not-found":
            message = "No account found with this email. Please sign up.";
            break;
          case "auth/wrong-password":
            message = "Incorrect password. Please try again.";
            break;
          case "auth/email-already-in-use":
            message = "This email is already registered. Please sign in.";
            break;
          case "auth/weak-password":
            message = "Password should be at least 6 characters long.";
            break;
          case "auth/invalid-email":
            message = "Please enter a valid email address.";
            break;
          case "auth/too-many-requests":
            message = "Too many failed attempts. Please try again later.";
            break;
          default:
            message = firebaseError.message || message;
        }
      } else if (error && typeof error === "object" && "message" in error) {
        message = (error as { message?: string }).message || message;
      }
      
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  const isSignIn = type === "sign-in";

  return (
    <div className="card-border lg:min-w-[566px]">
      <div className="flex flex-col gap-6 card py-14 px-10">
        <div className="flex flex-row gap-2 justify-center">
          <Image src="/profile-avatar.png" alt="logo" height={32} width={32} className="rounded-full" priority />
          <h2 className="text-primary-100">MockBuddy</h2>
        </div>
        <h3>Practice job interviews with AI</h3>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="w-full space-y-6 mt-4 form"
          >
            {!isSignIn && (
              <FormField
                control={form.control}
                name="name"
                label="Name"
                placeholder="Your Name"
                type="text"
              />
            )}

            <FormField
              control={form.control}
              name="email"
              label="Email"
              placeholder="Your email address"
              type="email"
            />
            <FormField
              control={form.control}
              name="password"
              label="Password"
              placeholder="Enter your password"
              type="password"
            />
            <Button className="btn" type="submit" disabled={isLoading}>
              {isLoading ? "Loading..." : isSignIn ? "Sign In" : "Create an Account"}
            </Button>
          </form>
        </Form>
        <p className="text-center">
          {isSignIn ? "No account yet?" : "Have an account already?"}
          <Link
            href={!isSignIn ? "/sign-in" : "/sign-up"}
            className="font-bold text-user-primary ml-1"
          >
            {!isSignIn ? "Sign In" : "Sign Up"}
          </Link>
        </p>
      </div>
    </div>
  );
};

export default AuthForm;

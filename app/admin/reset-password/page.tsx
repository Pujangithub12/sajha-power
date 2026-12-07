import type { Metadata } from "next";
import ResetPasswordForm from "@/components/admin/ResetPasswordForm";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

// Landing page for the link in Appwrite's password-recovery email.
export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const userId = typeof params.userId === "string" ? params.userId : "";
  const secret = typeof params.secret === "string" ? params.secret : "";

  return <ResetPasswordForm userId={userId} secret={secret} />;
}

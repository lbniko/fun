import { isVerified } from "@/app/lib/auth";
import Client from "./Client"

export default async function ProtectedPage() {
  const verified = await isVerified();

  if (!verified) {
    return <p>Please enter the secret code first.</p>;
  }

  return (
    <Client />
  )
}


import { isVerified } from "@/app/lib/auth";
import Client from "./Client"
import Redirect from "./redir";

export default async function ProtectedPage() {
  const verified = await isVerified();
 

  if (!verified) {
    return <Redirect />;
  }

  return (
    <Client />
  )
}


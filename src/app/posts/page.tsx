import { Redirect, redirectMetadata } from "@/components/Redirect";

export const metadata = redirectMetadata;

export default function PostsRedirect() {
  return <Redirect to="/#reflections" />;
}

import { Redirect, redirectMetadata } from "@/components/Redirect";

export const metadata = redirectMetadata;

export default function NotesRedirect() {
  return <Redirect to="/maps/" />;
}

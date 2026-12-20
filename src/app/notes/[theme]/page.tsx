import { Redirect, redirectMetadata } from "@/components/Redirect";

export const metadata = redirectMetadata;
export const dynamicParams = false;

// The old site had one page of maps per theme, at /notes/<theme>/
const OLD_THEME_PAGES = ["environment", "demographic", "art"];

export function generateStaticParams() {
  return OLD_THEME_PAGES.map((theme) => ({ theme }));
}

export default function NoteThemeRedirect() {
  return <Redirect to="/maps/" />;
}

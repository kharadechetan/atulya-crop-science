import { ContactClient } from "./ContactClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Atulya Crop Science",
  description: "Get in touch with Atulya Crop Science for enquiries about our crop nutrition products.",
};

type Props = {
  searchParams: Promise<{ subject?: string }>;
};

export default async function ContactPage({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  return <ContactClient initialSubject={resolvedParams.subject || ""} />;
}

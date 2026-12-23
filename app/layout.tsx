import type { Metadata } from "next";
import { cookies } from "next/headers";
import { LanguageProvider } from "@/components/Language";
import Navbar from "@/components/Navbar";
import "./globals.css";

async function language() {
  return (await cookies()).get("equb-language")?.value === "en" ? "en" : "am";
}

export async function generateMetadata(): Promise<Metadata> {
  const english = (await language()) === "en";
  return {
    description: english
      ? "Create or join an equb, track contributions and see each round’s draw."
      : "እቁብ ይፍጠሩ ወይም ይቀላቀሉ። መዋጮዎንና የየዙሩን የዕጣ ውጤት ይከታተሉ።",
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = await language();
  return (
    <html lang={lang}>
      <body>
        <LanguageProvider initial={lang}>
          <Navbar />
          <main>{children}</main>
        </LanguageProvider>
      </body>
    </html>
  );
}

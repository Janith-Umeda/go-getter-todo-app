import type { Metadata } from "next";
import "./globals.css";
import { ProjectProvider } from "@/context/ProjectContext";
import LayoutWrapper from "@/components/LayoutWrapper";

export const metadata: Metadata = {
  title: "GoGetter - Build Missions, Not Lists",
  description: "GoGetter is a precision task engine built for high-performance commanders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ProjectProvider>
          <LayoutWrapper>
            {children}
          </LayoutWrapper>
        </ProjectProvider>
      </body>
    </html>
  );
}

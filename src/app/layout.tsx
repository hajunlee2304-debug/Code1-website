import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/Footer";


export const metadata: Metadata = {
  title: "Code1",
  description: "Code1 쇼핑몰",
};


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="ko">

<body>

{children}

<Footer/>

</body>

    </html>

  );

}
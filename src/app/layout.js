import { Open_Sans, Poppins, Nunito } from "next/font/google";
import "./globals.css";

const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-open-sans",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-poppins",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-nunito",
});

export const metadata = {
  title: "Blooming Valley School Bilaspur | Nature Based Holistic School",
  description:
    "Blooming Valley School in Bilaspur is a nature based holistic concept school offering experiential learning, free child screening, readiness assessment, and activity driven classrooms.",
  keywords: [
    "blooming valley school",
    "bilaspur school",
    "nature based school",
    "holistic education school",
    "preschool in bilaspur",
    "experiential learning school",
    "activity based learning",
    "child screening program",
  ],
  openGraph: {
    title: "Blooming Valley School \u2013 Blooming Minds, Rooted in Nature",
    description:
      "A concept school with nature based, activity driven classrooms nurturing holistic child development.",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${openSans.variable} ${poppins.variable} ${nunito.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

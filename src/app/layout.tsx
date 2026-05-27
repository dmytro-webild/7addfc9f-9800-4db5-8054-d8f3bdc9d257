import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Poppins } from "next/font/google";



export const metadata: Metadata = {
  title: 'Royal Commission for AlUla | Future of Heritage & Tourism',
  description: 'Discover the Royal Commission for AlUla\'s vision for heritage preservation, sustainable tourism, and cultural innovation under Saudi Vision 2030. Explore ancient sites and luxury experiences.',
  openGraph: {
    "title": "Royal Commission for AlUla | Shaping the Future",
    "description": "Explore RCU's commitment to culture, heritage, nature, and innovation aligned with Saudi Vision 2030.",
    "url": "https://www.rcu.gov.sa",
    "siteName": "Royal Commission for AlUla",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg",
        "alt": "Cinematic desert view of AlUla"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Royal Commission for AlUla | Shaping the Future",
    "description": "Explore RCU's commitment to culture, heritage, nature, and innovation aligned with Saudi Vision 2030.",
    "images": [
      "http://img.b2bpic.net/free-photo/date-palms-oasis-sahara-desert_268835-1300.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${poppins.variable} antialiased`}>
          
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}

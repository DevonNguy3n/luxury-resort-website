import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import { ToastProvider } from "@/contexts/ToastContext";

const inter = Inter({
  subsets: ["latin", "vietnamese"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Boma Resort Nha Trang – Nghỉ dưỡng 5 sao bên bờ biển",
  description:
    "Trải nghiệm nghỉ dưỡng đẳng cấp 5 sao tại Boma Resort Nha Trang. Phòng view biển, villa riêng, spa cao cấp và ẩm thực tinh hoa ngay tại bờ biển Nha Trang, Việt Nam.",
  keywords: "resort nha trang, khách sạn 5 sao nha trang, boma resort, villa biển, spa nha trang",
  openGraph: {
    title: "Boma Resort Nha Trang",
    description: "Thiên đường nghỉ dưỡng đẳng cấp 5 sao bên bờ biển Nha Trang.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-50 text-slate-800">
        <AuthProvider>
          <ToastProvider>
            {children}
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

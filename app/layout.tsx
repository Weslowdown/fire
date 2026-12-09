import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "火种｜让值得发生的想法，被看见",
  description: "发现有行动力的想法，为它投下第一束光。火种是一个创意支持平台原型。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}

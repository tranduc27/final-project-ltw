import "./globals.css";

export const metadata = { title: "Luma Photos", description: "A private photo sharing app" };

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}

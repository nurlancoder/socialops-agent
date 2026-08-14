import "./globals.css";

export const metadata = {
  title: "SocialOps Agent — Console",
  description: "Autonomous Instagram DM operations agent — All Things Agentic Hackathon",
  icons: {
    icon: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2222%22 fill=%22%230E1013%22/><circle cx=%2250%22 cy=%2250%22 r=%2222%22 fill=%22%23FF6A1A%22/></svg>",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="az">
      <body>{children}</body>
    </html>
  );
}

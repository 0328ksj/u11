import "./globals.css"; // 디자인(Tailwind)을 불러오는 핵심 줄입니다!

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ko">
        <body className="antialiased text-gray-900 bg-gray-50">
        {children}
        </body>
        </html>
    );
}
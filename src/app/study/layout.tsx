interface LayoutProps {
    children: Readonly<React.ReactNode[]>;
}

export default async function StudyLayout({ children }: LayoutProps) {
    return (
        <div className="min-h-dvh flex flex-col">
            <header className="border-b px-4 py-3 bg-white print:hidden">
                <nav className="container mx-auto flex justify-between items-center">
                    <a href="/" className="font-bold text-lg">SAT Buddy</a>
                    <div className="flex gap-4">
                        <a href="/questions" className="text-gray-600 hover:text-gray-900">Questions</a>
                        <a href="/study/math" className="text-gray-600 hover:text-gray-900">Math</a>
                        <a href="/study/english" className="text-gray-600 hover:text-gray-900">English</a>
                    </div>
                </nav>
            </header>
            <main className="flex-1 container mx-auto p-4 w-full flex flex-col print:!max-w-full">
                {children}
            </main>
        </div>
    );
}
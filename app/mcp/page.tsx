import Link from "next/link"
import MCPComparison from "@/components/mcp-comparison"

export default function MCPPage() {
    return (
        <main className="min-h-screen bg-white p-8">
            <nav className="max-w-6xl mx-auto mb-8">
                <div className="flex gap-6 items-center">
                    <h1 className="text-2xl font-bold">Chatfin</h1>
                    <div className="flex gap-4">
                        <Link href="/" className="text-blue-600 hover:text-blue-800 font-medium">
                            Home
                        </Link>
                        <Link href="/mcp" className="text-blue-600 hover:text-blue-800 font-medium">
                            MCP
                        </Link>
                        <Link href="/usecases" className="text-blue-600 hover:text-blue-800 font-medium">
                            Usecases
                        </Link>
                    </div>
                </div>
            </nav>
            <div className="flex items-center justify-center">
                <MCPComparison />
            </div>
        </main>
    )
}

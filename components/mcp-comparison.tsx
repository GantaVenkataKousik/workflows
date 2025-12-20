'use client'

import React from 'react'
import Image from 'next/image'

export default function MCPComparison() {
    const serviceIcons = {
        database: '/logos/db.png',
        github: '/logos/github.png',
        notion: '/logos/drive.png',
        slack: '/logos/slack.png',
    }

    return (
        <div className="relative w-full max-w-7xl mx-auto px-4">
            <style>{`
                @keyframes flowingDash {
                    0% {
                        stroke-dashoffset: 0;
                    }
                    100% {
                        stroke-dashoffset: -24;
                    }
                }
                .animated-arrow {
                    animation: flowingDash 2s linear infinite;
                }
                @keyframes cardFloat {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-3px);
                    }
                }
                .card-float {
                    animation: cardFloat 3s ease-in-out infinite;
                }
            `}</style>

            <div className="grid grid-cols-2 gap-8 py-8">
                {/* WITHOUT MCP */}
                <div className="flex flex-col items-center relative">
                    <h2 className="text-3xl font-bold mb-8 text-gray-800">without MCP</h2>
                    <svg
                        viewBox="0 0 400 520"
                        className="w-full h-auto"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <linearGradient id="llmPinkLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#fecdd3', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#fbcfe8', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="llmGreenLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#d1fae5', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#c6f6d5', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="llmBlueLeft" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#dbeafe', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#bfdbfe', stopOpacity: 1 }} />
                            </linearGradient>
                            <marker id="arrowhead-mcp" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#999" />
                            </marker>
                        </defs>

                        {/* LLM Boxes */}
                        <g className="card-float">
                            <rect x="20" y="20" width="100" height="50" rx="8" fill="url(#llmPinkLeft)" stroke="#ec4899" strokeWidth="2" />
                            <text x="70" y="52" textAnchor="middle" fill="#be185d" fontSize="16" fontWeight="700">LLMs</text>
                        </g>
                        <g className="card-float" style={{ animationDelay: '0.3s' }}>
                            <rect x="150" y="20" width="100" height="50" rx="8" fill="url(#llmGreenLeft)" stroke="#10b981" strokeWidth="2" />
                            <text x="200" y="52" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="700">LLMs</text>
                        </g>
                        <g className="card-float" style={{ animationDelay: '0.6s' }}>
                            <rect x="280" y="20" width="100" height="50" rx="8" fill="url(#llmBlueLeft)" stroke="#3b82f6" strokeWidth="2" />
                            <text x="330" y="52" textAnchor="middle" fill="#1e40af" fontSize="16" fontWeight="700">LLMs</text>
                        </g>

                        {/* Chaotic animated connection lines */}
                        {/* From Pink LLM */}
                        <path d="M 70 70 L 55 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 70 70 L 150 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 70 70 L 245 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 70 70 L 340 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* From Green LLM */}
                        <path d="M 200 70 L 55 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 200 70 L 150 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 200 70 L 245 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 200 70 L 340 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* From Blue LLM */}
                        <path d="M 330 70 L 55 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 330 70 L 150 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 330 70 L 245 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                        <path d="M 330 70 L 340 420" fill="none" stroke="#999" strokeWidth="1.5" opacity="0.6" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                    </svg>

                    {/* Icons overlay */}
                    <div className="absolute bottom-20 flex gap-24 w-full justify-center px-4">
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.database} alt="Database" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.github} alt="GitHub" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.notion} alt="Notion" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.slack} alt="Slack" fill className="object-contain" unoptimized />
                        </div>
                    </div>
                </div>

                {/* WITH MCP */}
                <div className="flex flex-col items-center relative">
                    <h2 className="text-3xl font-bold mb-8 text-gray-800">with MCP</h2>
                    <svg
                        viewBox="0 0 400 520"
                        className="w-full h-auto"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <linearGradient id="llmPinkRight" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#fecdd3', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#fbcfe8', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="llmGreenRight" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#d1fae5', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#c6f6d5', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="llmBlueRight" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#dbeafe', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#bfdbfe', stopOpacity: 1 }} />
                            </linearGradient>
                            <linearGradient id="mcpGradRight" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" style={{ stopColor: '#f3f4f6', stopOpacity: 1 }} />
                                <stop offset="100%" style={{ stopColor: '#e5e7eb', stopOpacity: 1 }} />
                            </linearGradient>
                            <marker id="arrowhead-mcp2" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#6366f1" />
                            </marker>
                        </defs>

                        {/* LLM Boxes */}
                        <g className="card-float">
                            <rect x="20" y="20" width="100" height="50" rx="8" fill="url(#llmPinkRight)" stroke="#ec4899" strokeWidth="2" />
                            <text x="70" y="52" textAnchor="middle" fill="#be185d" fontSize="16" fontWeight="700">LLMs</text>
                        </g>
                        <g className="card-float" style={{ animationDelay: '0.3s' }}>
                            <rect x="150" y="20" width="100" height="50" rx="8" fill="url(#llmGreenRight)" stroke="#10b981" strokeWidth="2" />
                            <text x="200" y="52" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="700">LLMs</text>
                        </g>
                        <g className="card-float" style={{ animationDelay: '0.6s' }}>
                            <rect x="280" y="20" width="100" height="50" rx="8" fill="url(#llmBlueRight)" stroke="#3b82f6" strokeWidth="2" />
                            <text x="330" y="52" textAnchor="middle" fill="#1e40af" fontSize="16" fontWeight="700">LLMs</text>
                        </g>

                        {/* MCP Hub */}
                        <g className="card-float" style={{ animationDelay: '0.4s' }}>
                            <rect x="130" y="160" width="140" height="70" rx="10" fill="url(#mcpGradRight)" stroke="#000" strokeWidth="2.5" />
                            <text x="200" y="200" textAnchor="middle" dominantBaseline="middle" fill="#000" fontSize="20" fontWeight="700">MCP</text>
                        </g>

                        {/* Animated connection lines */}
                        {/* Pink LLM to MCP */}
                        <path d="M 70 70 L 70 130 L 170 130 L 170 160" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* Green LLM to MCP */}
                        <path d="M 200 70 L 200 160" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* Blue LLM to MCP */}
                        <path d="M 330 70 L 330 130 L 230 130 L 230 160" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* MCP to Database */}
                        <path d="M 155 230 L 55 420" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* MCP to GitHub */}
                        <path d="M 180 230 L 150 420" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* MCP to Notion */}
                        <path d="M 220 230 L 245 420" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>

                        {/* MCP to Slack */}
                        <path d="M 245 230 L 340 420" fill="none" stroke="#6366f1" strokeWidth="2.5" strokeDasharray="4 4" markerEnd="url(#arrowhead-mcp2)">
                            <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
                        </path>
                    </svg>

                    {/* Icons overlay */}
                    <div className="absolute bottom-20 flex gap-24 w-full justify-center px-4">
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.database} alt="Database" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.github} alt="GitHub" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.notion} alt="Notion" fill className="object-contain" unoptimized />
                        </div>
                        <div className="w-12 h-12 relative">
                            <Image src={serviceIcons.slack} alt="Slack" fill className="object-contain" unoptimized />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
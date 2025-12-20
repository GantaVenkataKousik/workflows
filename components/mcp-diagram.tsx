'use client'

import React from 'react'

export default function MCPDiagram() {
    return (
        <div className="relative w-full max-w-6xl mx-auto">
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
                @keyframes pulse-glow {
                    0%, 100% {
                        filter: drop-shadow(0 0 3px rgba(59, 130, 246, 0.3));
                    }
                    50% {
                        filter: drop-shadow(0 0 12px rgba(59, 130, 246, 0.8));
                    }
                }
                .glow-arrow {
                    animation: pulse-glow 2s ease-in-out infinite;
                }
                @keyframes arrowPulse {
                    0%, 100% {
                        opacity: 1;
                    }
                    50% {
                        opacity: 0.6;
                    }
                }
                .arrow-head {
                    animation: arrowPulse 2s ease-in-out infinite;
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

            <h1 className="text-4xl font-bold text-center mb-12 text-gray-800">with MCP</h1>

            <svg
                viewBox="0 0 900 500"
                className="w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Defs for gradients */}
                <defs>
                    <linearGradient id="llmGradPink" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#ec4899', stopOpacity: 0.1 }} />
                        <stop offset="100%" style={{ stopColor: '#ec4899', stopOpacity: 0.05 }} />
                    </linearGradient>
                    <linearGradient id="llmGradGreen" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.1 }} />
                        <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 0.05 }} />
                    </linearGradient>
                    <linearGradient id="llmGradBlue" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#3b82f6', stopOpacity: 0.1 }} />
                        <stop offset="100%" style={{ stopColor: '#3b82f6', stopOpacity: 0.05 }} />
                    </linearGradient>
                    <linearGradient id="mcpGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#6366f1', stopOpacity: 0.15 }} />
                        <stop offset="100%" style={{ stopColor: '#6366f1', stopOpacity: 0.08 }} />
                    </linearGradient>
                    <linearGradient id="serviceGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.08 }} />
                        <stop offset="100%" style={{ stopColor: '#8b5cf6', stopOpacity: 0.03 }} />
                    </linearGradient>
                </defs>

                {/* LLM Boxes - Top Row */}
                {/* LLM 1 - Pink */}
                <g className="card-float">
                    <rect
                        x="100"
                        y="30"
                        width="150"
                        height="70"
                        rx="8"
                        fill="url(#llmGradPink)"
                        stroke="#ec4899"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(236, 72, 153, 0.25))"
                    />
                    <text
                        x="175"
                        y="75"
                        textAnchor="middle"
                        fill="#ec4899"
                        fontSize="26"
                        fontWeight="700"
                    >
                        LLMs
                    </text>
                </g>

                {/* LLM 2 - Green */}
                <g className="card-float" style={{ animationDelay: '0.3s' }}>
                    <rect
                        x="375"
                        y="30"
                        width="150"
                        height="70"
                        rx="8"
                        fill="url(#llmGradGreen)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.25))"
                    />
                    <text
                        x="450"
                        y="75"
                        textAnchor="middle"
                        fill="#10b981"
                        fontSize="26"
                        fontWeight="700"
                    >
                        LLMs
                    </text>
                </g>

                {/* LLM 3 - Blue */}
                <g className="card-float" style={{ animationDelay: '0.6s' }}>
                    <rect
                        x="650"
                        y="30"
                        width="150"
                        height="70"
                        rx="8"
                        fill="url(#llmGradBlue)"
                        stroke="#3b82f6"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(59, 130, 246, 0.25))"
                    />
                    <text
                        x="725"
                        y="75"
                        textAnchor="middle"
                        fill="#3b82f6"
                        fontSize="26"
                        fontWeight="700"
                    >
                        LLMs
                    </text>
                </g>

                {/* MCP Box - Center */}
                <g className="card-float" style={{ animationDelay: '0.4s' }}>
                    <rect
                        x="350"
                        y="180"
                        width="200"
                        height="80"
                        rx="10"
                        fill="url(#mcpGrad)"
                        stroke="#6366f1"
                        strokeWidth="3"
                        filter="drop-shadow(0 6px 16px rgba(99, 102, 241, 0.3))"
                    />
                    {/* MCP Icon - Paperclip */}
                    <path
                        d="M 445 210 Q 445 205 450 205 Q 455 205 455 210 L 455 230 Q 455 240 445 240 Q 435 240 435 230 L 435 215 Q 435 200 450 200 Q 465 200 465 215 L 465 235"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="2.5"
                        opacity="0.6"
                    />
                    <text
                        x="450"
                        y="235"
                        textAnchor="middle"
                        fill="#6366f1"
                        fontSize="30"
                        fontWeight="700"
                    >
                        MCP
                    </text>
                </g>

                {/* Service Boxes - Bottom Row */}
                {/* Database */}
                <g className="card-float" style={{ animationDelay: '0.2s' }}>
                    <rect
                        x="100"
                        y="380"
                        width="120"
                        height="80"
                        rx="8"
                        fill="url(#serviceGrad)"
                        stroke="#8b5cf6"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(139, 92, 246, 0.2))"
                    />
                    {/* Database Icon */}
                    <ellipse cx="160" cy="405" rx="18" ry="6" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.7" />
                    <rect x="142" y="405" width="36" height="20" fill="none" stroke="#3b82f6" strokeWidth="2" opacity="0.7" />
                    <ellipse cx="160" cy="425" rx="18" ry="6" fill="#3b82f6" opacity="0.3" />
                    <line x1="142" y1="410" x2="178" y2="410" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5" />
                    <line x1="142" y1="415" x2="178" y2="415" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5" />
                    <text
                        x="160"
                        y="450"
                        textAnchor="middle"
                        fill="#6366f1"
                        fontSize="14"
                        fontWeight="600"
                    >
                        Database
                    </text>
                </g>

                {/* GitHub */}
                <g className="card-float" style={{ animationDelay: '0.5s' }}>
                    <rect
                        x="280"
                        y="380"
                        width="120"
                        height="80"
                        rx="8"
                        fill="url(#serviceGrad)"
                        stroke="#8b5cf6"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(139, 92, 246, 0.2))"
                    />
                    {/* GitHub Icon */}
                    <circle cx="340" cy="415" r="18" fill="none" stroke="#1f2937" strokeWidth="2" opacity="0.7" />
                    <circle cx="340" cy="415" r="12" fill="#1f2937" opacity="0.2" />
                    <path d="M 334 415 L 334 425 M 346 415 L 346 425" stroke="#1f2937" strokeWidth="2" opacity="0.6" />
                    <circle cx="334" cy="425" r="2" fill="#1f2937" opacity="0.6" />
                    <circle cx="346" cy="425" r="2" fill="#1f2937" opacity="0.6" />
                    <text
                        x="340"
                        y="450"
                        textAnchor="middle"
                        fill="#6366f1"
                        fontSize="14"
                        fontWeight="600"
                    >
                        GitHub
                    </text>
                </g>

                {/* Google Drive */}
                <g className="card-float" style={{ animationDelay: '0.8s' }}>
                    <rect
                        x="460"
                        y="380"
                        width="120"
                        height="80"
                        rx="8"
                        fill="url(#serviceGrad)"
                        stroke="#8b5cf6"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(139, 92, 246, 0.2))"
                    />
                    {/* Google Drive Icon - Triangle */}
                    <polygon points="520,400 535,425 505,425" fill="none" stroke="#34a853" strokeWidth="2" opacity="0.7" />
                    <polygon points="520,400 535,425 535,410" fill="#34a853" opacity="0.2" />
                    <polygon points="520,400 505,425 505,410" fill="#ea4335" opacity="0.2" />
                    <polygon points="505,425 535,425 520,440" fill="#fbbc04" opacity="0.2" />
                    <text
                        x="520"
                        y="455"
                        textAnchor="middle"
                        fill="#6366f1"
                        fontSize="13"
                        fontWeight="600"
                    >
                        Google Drive
                    </text>
                </g>

                {/* Slack */}
                <g className="card-float" style={{ animationDelay: '1s' }}>
                    <rect
                        x="640"
                        y="380"
                        width="120"
                        height="80"
                        rx="8"
                        fill="url(#serviceGrad)"
                        stroke="#8b5cf6"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(139, 92, 246, 0.2))"
                    />
                    {/* Slack Icon */}
                    <rect x="692" y="405" width="8" height="8" rx="2" fill="#e01e5a" opacity="0.7" />
                    <rect x="704" y="405" width="8" height="8" rx="2" fill="#36c5f0" opacity="0.7" />
                    <rect x="692" y="417" width="8" height="8" rx="2" fill="#2eb67d" opacity="0.7" />
                    <rect x="704" y="417" width="8" height="8" rx="2" fill="#ecb22e" opacity="0.7" />
                    <text
                        x="700"
                        y="450"
                        textAnchor="middle"
                        fill="#6366f1"
                        fontSize="14"
                        fontWeight="600"
                    >
                        Slack
                    </text>
                </g>

                {/* Arrows from LLMs to MCP */}
                {/* LLM 1 to MCP */}
                <path
                    d="M 175 100 L 175 140 L 380 140 L 380 180"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="380,180 375,168 385,168"
                    fill="#6366f1"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(99, 102, 241, 0.6))"
                />

                {/* LLM 2 to MCP */}
                <path
                    d="M 450 100 L 450 180"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="450,180 445,168 455,168"
                    fill="#6366f1"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(99, 102, 241, 0.6))"
                />

                {/* LLM 3 to MCP */}
                <path
                    d="M 725 100 L 725 140 L 520 140 L 520 180"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="520,180 515,168 525,168"
                    fill="#6366f1"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(99, 102, 241, 0.6))"
                />

                {/* Arrows from MCP to Services */}
                {/* MCP to Database */}
                <path
                    d="M 160 260 L 160 380"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="160,380 155,368 165,368"
                    fill="#8b5cf6"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(139, 92, 246, 0.6))"
                />

                {/* MCP to GitHub */}
                <path
                    d="M 340 260 L 340 380"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="340,380 335,368 345,368"
                    fill="#8b5cf6"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(139, 92, 246, 0.6))"
                />

                {/* MCP to Google Drive */}
                <path
                    d="M 520 260 L 520 380"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="520,380 515,368 525,368"
                    fill="#8b5cf6"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(139, 92, 246, 0.6))"
                />

                {/* MCP to Slack */}
                <path
                    d="M 700 260 L 700 380"
                    fill="none"
                    stroke="#8b5cf6"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                />
                <polygon
                    points="700,380 695,368 705,368"
                    fill="#8b5cf6"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(139, 92, 246, 0.6))"
                />
            </svg>
        </div>
    )
}

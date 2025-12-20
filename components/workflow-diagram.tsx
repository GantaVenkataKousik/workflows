'use client'

import React from 'react'

export default function WorkflowDiagram() {
    return (
        <div className="relative w-full max-w-4xl">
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
                        filter: drop-shadow(0 0 3px rgba(16, 185, 129, 0.3));
                    }
                    50% {
                        filter: drop-shadow(0 0 12px rgba(16, 185, 129, 0.8));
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
                        transform: translateY(-2px);
                    }
                }
                .card-float {
                    animation: cardFloat 3s ease-in-out infinite;
                }
            `}</style>
            <svg
                viewBox="0 0 800 600"
                className="w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Defs for gradients */}
                <defs>
                    <linearGradient id="chatfinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.1 }} />
                        <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 0.05 }} />
                    </linearGradient>
                    <linearGradient id="moduleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.08 }} />
                        <stop offset="100%" style={{ stopColor: '#059669', stopOpacity: 0.03 }} />
                    </linearGradient>
                    <linearGradient id="contextGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style={{ stopColor: '#10b981', stopOpacity: 0.06 }} />
                        <stop offset="100%" style={{ stopColor: '#10b981', stopOpacity: 0.06 }} />
                    </linearGradient>
                </defs>

                {/* Chatfin Box */}
                <g className="card-float">
                    <rect
                        x="325"
                        y="30"
                        width="150"
                        height="80"
                        rx="8"
                        fill="url(#chatfinGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.25))"
                    />
                    {/* Icon - Chatbot */}
                    <circle cx="355" cy="65" r="3" fill="#10b981" opacity="0.6" />
                    <circle cx="355" cy="73" r="3" fill="#10b981" opacity="0.6" />
                    <circle cx="355" cy="81" r="3" fill="#10b981" opacity="0.6" />
                    <rect x="365" y="63" width="30" height="6" rx="2" fill="#10b981" opacity="0.5" />
                    <rect x="365" y="71" width="28" height="6" rx="2" fill="#10b981" opacity="0.5" />
                    <rect x="365" y="79" width="24" height="6" rx="2" fill="#10b981" opacity="0.5" />
                    <text
                        x="400"
                        y="80"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="28"
                        fontWeight="700"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        Chatfin
                    </text>
                </g>

                {/* Gen AI Box */}
                <g className="card-float" style={{ animationDelay: '0.2s' }}>
                    <rect
                        x="100"
                        y="220"
                        width="150"
                        height="80"
                        rx="8"
                        fill="url(#moduleGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.2))"
                    />
                    {/* Icon - Brain/AI */}
                    <circle cx="135" cy="255" r="8" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
                    <path d="M 135 247 Q 130 250 135 255 Q 140 250 135 247" fill="#10b981" opacity="0.5" />
                    <circle cx="135" cy="270" r="3" fill="#10b981" opacity="0.6" />
                    <text
                        x="175"
                        y="270"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="24"
                        fontWeight="600"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        Gen AI
                    </text>
                </g>

                {/* ML Box */}
                <g className="card-float" style={{ animationDelay: '0.4s' }}>
                    <rect
                        x="325"
                        y="220"
                        width="150"
                        height="80"
                        rx="8"
                        fill="url(#moduleGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.2))"
                    />
                    {/* Icon - ML/Graph */}
                    <rect x="360" y="260" width="8" height="12" fill="#10b981" opacity="0.5" />
                    <rect x="375" y="253" width="8" height="19" fill="#10b981" opacity="0.5" />
                    <rect x="390" y="257" width="8" height="15" fill="#10b981" opacity="0.5" />
                    <text
                        x="400"
                        y="270"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="24"
                        fontWeight="600"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        ML
                    </text>
                </g>

                {/* Machine Vision Box */}
                <g className="card-float" style={{ animationDelay: '0.6s' }}>
                    <rect
                        x="550"
                        y="220"
                        width="150"
                        height="80"
                        rx="8"
                        fill="url(#moduleGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.2))"
                    />
                    {/* Icon - Eye/Vision */}
                    <circle cx="590" cy="263" r="6" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
                    <circle cx="590" cy="263" r="3" fill="#10b981" opacity="0.6" />
                    <circle cx="610" cy="263" r="6" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
                    <circle cx="610" cy="263" r="3" fill="#10b981" opacity="0.6" />
                    <path d="M 596 263 L 604 263" stroke="#10b981" strokeWidth="1.5" opacity="0.5" />
                    <text
                        x="625"
                        y="255"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="24"
                        fontWeight="600"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        Machine
                    </text>
                    <text
                        x="625"
                        y="285"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="24"
                        fontWeight="600"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        vision
                    </text>
                </g>

                {/* Finance Context Box */}
                <g className="card-float" style={{ animationDelay: '0.3s' }}>
                    <rect
                        x="175"
                        y="370"
                        width="450"
                        height="60"
                        rx="8"
                        fill="url(#contextGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.2))"
                    />
                    {/* Icon - Finance */}
                    <rect x="210" y="393" width="4" height="16" fill="#10b981" opacity="0.5" />
                    <rect x="217" y="395" width="4" height="14" fill="#10b981" opacity="0.5" />
                    <rect x="224" y="391" width="4" height="18" fill="#10b981" opacity="0.5" />
                    <text
                        x="400"
                        y="410"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="28"
                        fontWeight="700"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        Finance Context
                    </text>
                </g>

                {/* Data Box */}
                <g className="card-float" style={{ animationDelay: '0.5s' }}>
                    <rect
                        x="175"
                        y="500"
                        width="450"
                        height="60"
                        rx="8"
                        fill="url(#contextGrad)"
                        stroke="#10b981"
                        strokeWidth="2.5"
                        filter="drop-shadow(0 4px 12px rgba(16, 185, 129, 0.2))"
                    />
                    {/* Icon - Database */}
                    <ellipse cx="225" cy="525" rx="8" ry="3" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
                    <rect x="217" y="525" width="16" height="8" fill="none" stroke="#10b981" strokeWidth="1.5" opacity="0.6" />
                    <ellipse cx="225" cy="533" rx="8" ry="3" fill="#10b981" opacity="0.3" />
                    <text
                        x="400"
                        y="540"
                        textAnchor="middle"
                        fill="#047857"
                        fontSize="28"
                        fontWeight="700"
                        filter="drop-shadow(0 0 2px rgba(255, 255, 255, 0.9))"
                    >
                        Data
                    </text>
                </g>

                {/* Dashed arrows from AI modules to Chatfin */}
                {/* Gen AI to Chatfin */}
                <path
                    d="M 175 260 L 175 150 L 340 150 L 340 30"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="340,30 335,40 345,40"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* ML to Chatfin */}
                <path
                    d="M 400 260 L 400 30"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="400,30 395,40 405,40"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* Machine Vision to Chatfin */}
                <path
                    d="M 625 260 L 625 150 L 460 150 L 460 30"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="460,30 455,40 465,40"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* Dashed arrows from Finance Context to AI modules */}
                {/* Finance Context to Gen AI */}
                <path
                    d="M 175 180 L 175 380"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="175,380 170,368 180,368"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* Finance Context to ML */}
                <path
                    d="M 400 180 L 400 380"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="400,380 395,368 405,368"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* Finance Context to Machine Vision */}
                <path
                    d="M 625 180 L 625 380"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="625,380 620,368 630,368"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />

                {/* Dashed arrow from Data to Finance Context */}
                <path
                    d="M 400 430 L 400 560"
                    fill="none"
                    stroke="#10b981"
                    strokeWidth="2.5"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.4))"
                />
                <polygon
                    points="400,560 395,548 405,548"
                    fill="#10b981"
                    className="arrow-head"
                    filter="drop-shadow(0 0 4px rgba(16, 185, 129, 0.6))"
                />
            </svg>
        </div>
    )
}

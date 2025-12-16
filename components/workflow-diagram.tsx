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
                        filter: drop-shadow(0 0 3px rgba(255, 255, 255, 0.5));
                    }
                    50% {
                        filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.8));
                    }
                }
                .glow-arrow {
                    animation: pulse-glow 2s ease-in-out infinite;
                }
            `}</style>
            <svg
                viewBox="0 0 800 600"
                className="w-full h-auto"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Chatfin Box */}
                <rect
                    x="325"
                    y="30"
                    width="150"
                    height="80"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.6))"
                />
                <text
                    x="400"
                    y="80"
                    textAnchor="middle"
                    fill="white"
                    fontSize="28"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    Chatfin
                </text>

                {/* Gen AI Box */}
                <rect
                    x="100"
                    y="220"
                    width="150"
                    height="80"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))"
                />
                <text
                    x="175"
                    y="270"
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    Gen AI
                </text>

                {/* ML Box */}
                <rect
                    x="325"
                    y="220"
                    width="150"
                    height="80"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))"
                />
                <text
                    x="400"
                    y="270"
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    ML
                </text>

                {/* Machine Vision Box */}
                <rect
                    x="550"
                    y="220"
                    width="150"
                    height="80"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))"
                />
                <text
                    x="625"
                    y="255"
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    Machine
                </text>
                <text
                    x="625"
                    y="285"
                    textAnchor="middle"
                    fill="white"
                    fontSize="24"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    vision
                </text>

                {/* Finance Context Box */}
                <rect
                    x="175"
                    y="370"
                    width="450"
                    height="60"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))"
                />
                <text
                    x="400"
                    y="410"
                    textAnchor="middle"
                    fill="white"
                    fontSize="28"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    Finance Context
                </text>

                {/* Data Box */}
                <rect
                    x="175"
                    y="500"
                    width="450"
                    height="60"
                    rx="8"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    filter="drop-shadow(0 0 8px rgba(255, 255, 255, 0.4))"
                />
                <text
                    x="400"
                    y="540"
                    textAnchor="middle"
                    fill="white"
                    fontSize="28"
                    fontWeight="400"
                    filter="drop-shadow(0 0 4px rgba(0, 0, 0, 0.3))"
                >
                    Data
                </text>

                {/* Dashed arrows from AI modules to Chatfin */}
                {/* Gen AI to Chatfin */}
                <path
                    d="M 175 220 L 175 150 L 340 150 L 340 110"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="340,110 335,118 345,118"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* ML to Chatfin */}
                <path
                    d="M 400 220 L 400 110"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="400,110 395,118 405,118"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* Machine Vision to Chatfin */}
                <path
                    d="M 625 220 L 625 150 L 460 150 L 460 110"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="460,110 455,118 465,118"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* Dashed arrows from Finance Context to AI modules */}
                {/* Finance Context to Gen AI */}
                <path
                    d="M 240 370 L 175 300"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="175,300 178,309 186,305"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* Finance Context to ML */}
                <path
                    d="M 400 370 L 400 300"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="400,300 395,308 405,308"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* Finance Context to Machine Vision */}
                <path
                    d="M 560 370 L 625 300"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="625,300 614,305 622,309"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />

                {/* Dashed arrow from Data to Finance Context */}
                <path
                    d="M 400 500 L 400 430"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="12,6"
                    className="animated-arrow glow-arrow"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
                <polygon
                    points="400,430 395,438 405,438"
                    fill="white"
                    filter="drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))"
                />
            </svg>
        </div>
    )
}

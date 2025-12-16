"use client"

export default function ClassicPatternDiagram() {
  return (
    <div className="w-full max-w-5xl font-sans">

      <div className="flex gap-6 pt-6">
        {/* AI Workflow Section */}
        <div className="flex-1 border-2 border-dashed border-sky-400 rounded-xl p-3 relative">
          <h2 className="text-2xl font-bold text-center mb-8 font-[Montserrat]" style={{ color: "#0b6d45" }}>
            AI Workflow
          </h2>

          <svg className="w-full h-[550px]" viewBox="0 0 280 450">
            {/* Animated line definitions */}
            <defs>
              <marker id="arrowhead-workflow" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
              </marker>
            </defs>

            {/* Start Node */}
            <rect x="100" y="10" width="80" height="36" rx="18" fill="white" stroke="#f97316" strokeWidth="2" />
            <text x="140" y="34" textAnchor="middle" className="fill-orange-500 text-sm font-medium">
              Start
            </text>

            {/* Line: Start to Task A */}
            <line
              x1="140"
              y1="46"
              x2="140"
              y2="80"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* Task A Node */}
            <rect x="90" y="85" width="100" height="40" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <text x="140" y="111" textAnchor="middle" className="fill-gray-800 text-sm font-medium">
              Task A
            </text>

            {/* Line: Task A to Decision */}
            <line
              x1="140"
              y1="125"
              x2="140"
              y2="165"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* Decision Diamond */}
            <polygon points="140,170 200,220 140,270 80,220" fill="white" stroke="#3b82f6" strokeWidth="2" />
            <text x="140" y="225" textAnchor="middle" className="fill-blue-500 text-sm font-medium">
              Decision
            </text>

            {/* Line: Decision to Task B (Yes) */}
            <path
              d="M 80,220 L 50,220 L 50,310"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>
            <text x="45" y="280" className="fill-gray-700 text-xs">
              Yes
            </text>

            {/* Line: Decision to Task C (No) */}
            <path
              d="M 200,220 L 230,220 L 230,310"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>
            <text x="235" y="280" className="fill-gray-700 text-xs">
              No
            </text>

            {/* Task B Node */}
            <rect
              x="10"
              y="315"
              width="80"
              height="40"
              rx="6"
              fill="#fef9c3"
              stroke="#ca8a04"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text x="50" y="341" textAnchor="middle" className="fill-yellow-600 text-sm font-medium italic">
              Task B
            </text>

            {/* Task C Node */}
            <rect
              x="190"
              y="315"
              width="80"
              height="40"
              rx="6"
              fill="#fef9c3"
              stroke="#ca8a04"
              strokeWidth="2"
              strokeDasharray="4 2"
            />
            <text x="230" y="341" textAnchor="middle" className="fill-yellow-600 text-sm font-medium italic">
              Task C
            </text>

            {/* Line: Task B to End */}
            <path
              d="M 50,355 L 50,400 Q 50,415 65,415 L 115,415"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>

            {/* Line: Task C to End */}
            <path
              d="M 230,355 L 230,400 Q 230,415 215,415 L 165,415"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-workflow)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>

            {/* End Node */}
            <rect x="100" y="397" width="80" height="36" rx="18" fill="white" stroke="#f97316" strokeWidth="2" />
            <text x="140" y="421" textAnchor="middle" className="fill-orange-500 text-sm font-medium">
              End
            </text>
          </svg>
        </div>

        <div className="flex-1 border-2 border-dashed border-sky-400 rounded-xl p-3 relative">
          <h2 className="text-2xl font-bold text-center mb-8 font-[Montserrat]" style={{ color: "#0b6d45" }}>AI Agent</h2>

          <svg className="w-full h-[600px]" viewBox="0 0 360 560">
            {/* Animated line definitions */}
            <defs>
              <marker id="arrowhead-agent" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                <polygon points="0 0, 10 3.5, 0 7" fill="#374151" />
              </marker>
            </defs>

            {/* Environment Node - positioned left */}
            <rect x="30" y="70" width="110" height="44" rx="6" fill="#93c5fd" stroke="#3b82f6" strokeWidth="2" />
            <text x="85" y="98" textAnchor="middle" className="fill-gray-800 text-sm font-medium">
              Environment
            </text>

            {/* Input Node - positioned right top */}
            <rect x="200" y="20" width="80" height="36" rx="6" fill="white" stroke="#f97316" strokeWidth="2" />
            <text x="240" y="44" textAnchor="middle" className="fill-orange-500 text-sm font-medium">
              Input
            </text>

            {/* Provides: Environment to Input */}
            <text x="145" y="35" className="fill-gray-700 text-xs">
              Provides
            </text>
            <path
              d="M 85,70 L 85,38 L 195,38"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>

            {/* Receives: Input to Agent */}
            <text x="250" y="80" className="fill-gray-700 text-xs">
              Receives
            </text>
            <line
              x1="240"
              y1="56"
              x2="240"
              y2="115"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* Agent Node - centered */}
            <rect x="195" y="120" width="90" height="44" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
            <text x="240" y="148" textAnchor="middle" className="fill-gray-800 text-sm font-medium">
              Agent
            </text>

            {/* Acts on: Environment to Agent */}
            <text x="115" y="135" className="fill-gray-700 text-xs">
              Acts on
            </text>
            <line
              x1="140"
              y1="114"
              x2="190"
              y2="142"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* Processes: Agent to ProcessInput */}
            <text x="195" y="195" className="fill-gray-700 text-xs">
              Processes
            </text>
            <line
              x1="240"
              y1="164"
              x2="240"
              y2="220"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* ProcessInput Node */}
            <rect x="175" y="225" width="130" height="40" rx="6" fill="white" stroke="#3b82f6" strokeWidth="2" />
            <text x="240" y="251" textAnchor="middle" className="fill-blue-500 text-sm font-medium">
              ProcessInput
            </text>

            {/* Decides: ProcessInput to DecideAction */}
            <text x="200" y="295" className="fill-gray-700 text-xs">
              Decides
            </text>
            <line
              x1="240"
              y1="265"
              x2="240"
              y2="315"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* DecideAction Node */}
            <rect x="170" y="320" width="140" height="40" rx="6" fill="white" stroke="#9ca3af" strokeWidth="2" />
            <text x="240" y="346" textAnchor="middle" className="fill-gray-700 text-sm font-medium">
              DecideAction
            </text>

            {/* Executes: DecideAction to ExecuteAction */}
            <text x="195" y="390" className="fill-gray-700 text-xs">
              Executes
            </text>
            <line
              x1="240"
              y1="360"
              x2="240"
              y2="410"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* ExecuteAction Node */}
            <rect x="170" y="415" width="140" height="40" rx="6" fill="white" stroke="#22c55e" strokeWidth="2" />
            <text x="240" y="441" textAnchor="middle" className="fill-green-500 text-sm font-medium">
              ExecuteAction
            </text>

            {/* Feeds back: ExecuteAction to Feedback */}
            <text x="160" y="480" className="fill-gray-700 text-xs">
              Feeds back
            </text>
            <line
              x1="240"
              y1="455"
              x2="240"
              y2="485"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </line>

            {/* Feedback Node */}
            <rect x="190" y="490" width="110" height="40" rx="6" fill="#5eead4" stroke="#14b8a6" strokeWidth="2" />
            <text x="245" y="516" textAnchor="middle" className="fill-gray-800 text-sm font-medium">
              Feedback
            </text>

            {/* Updates: Feedback back to Agent */}
            <text x="330" y="320" className="fill-gray-700 text-xs">
              Updates
            </text>
            <path
              d="M 300,510 L 350,510 L 350,142 L 290,142"
              fill="none"
              stroke="#374151"
              strokeWidth="2"
              strokeDasharray="4 4"
              markerEnd="url(#arrowhead-agent)"
            >
              <animate attributeName="stroke-dashoffset" from="8" to="0" dur="0.5s" repeatCount="indefinite" />
            </path>
          </svg>
        </div>
      </div>
    </div>
  )
}

import React from 'react';
import BinaryTreeDiagram from './BinaryTreeDiagram';
import {
  AllSevenGatesSvg,
  UniversalBasicGatesSvg,
  WorkedUniversalCircuitsSvg,
  WorkedTraceAndOrNandSvg,
  HalfAdderSvg,
  FullAdderSvg,
  HalfSubtractorSvg,
  FullSubtractorSvg,
  CnotGateSvg,
  TwoBitComparatorSvg,
  FactoryAlarmSvg,
  Class12Board1NandSvg,
  Class12Board2NorSvg,
} from './LogicGateDiagrams';
import {
  PythonModesAndTypesSvg,
  PythonIndentationAndRangeSvg,
} from './Class8PythonDiagrams';
import {
  HtmlDocumentTreeSvg,
  HtmlTableSpanSvg,
} from './Class8HtmlDiagrams';
import {
  AppTypesComparisonSvg,
  AppDevLifecycleSvg,
} from './Class8AppDevDiagrams';
import {
  NetworkTypesScaleSvg,
  NetworkTopologiesSvg,
  CloudComputingModelsSvg,
} from './Class8NetworkDiagrams';
import {
  AiThreeDomainsSvg,
  AiProjectCycleAndRobotSvg,
} from './Class8AiDiagrams';
import {
  Encoder4to2Svg,
  Encoder8to3Svg,
  Decoder2to4Svg,
  Decoder3to8Svg,
  Mux4to1Svg,
  Mux8to1Svg,
  XorXnorUniversalSvg,
} from './CombinationalDiagrams';
import {
  ConditionalFlowDiagramsSvg,
  SwitchFallThroughSvg,
} from './Class8ConditionalDiagrams';
import {
  RmoVsCmoSvg,
  AddressDerivationSvg,
  Java2DHeapSvg,
  MatrixRegionsSvg,
} from './ArrayMemoryDiagrams';
import {
  FiveInheritanceTypesSvg,
  ConstructorChainingSvg,
  AccessVisibilitySvg,
  PolymorphismDispatchSvg,
} from './InheritanceDiagrams';
import {
  BigOGrowthCurvesSvg,
  AsymptoticNotationsSvg,
  IntegralBoundsSvg,
  ExpressionTreeStackSvg,
} from './ComplexityExpressionDiagrams';
import {
  StackOperationsSvg,
  LinearQueueDriftSvg,
  CircularQueueRingSvg,
  DequeEndsSvg,
} from './LinearDsDiagrams';
import {
  SinglyDoublyLinkedListSvg,
  LinkedStackQueueSvg,
  BinaryTreeAnatomySvg,
  BinaryTreeTypesSvg,
  TreeTraversalsReconstructSvg,
} from './LinkedListTreeDiagrams';
import {
  Mock1BinaryTreeSvg,
  Mock2BinaryTreeSvg,
} from './MockPaperDiagrams';
import {
  OsLayerArchitectureSvg,
  BootingSequenceSvg,
  CuiVsGuiWimpSvg,
} from './Class8OsDiagrams';
import {
  JavaExecutionPipelineSvg,
  JavaDataTypesTreeSvg,
  JavaOperatorPrecedenceSvg,
} from './Class8JavaDiagrams';
import {
  FlowchartSymbolsSvg,
  SequentialFlowchartSvg,
  DecisionFlowchartSvg,
  LoopFlowchartSvg,
} from './Class8FlowchartDiagrams';

const AnnArchitectureSvg = () => {
  const inputs = [
    { y: 105, label: 'In 1' },
    { y: 175, label: 'In 2' },
    { y: 245, label: 'In 3' },
  ];
  const hidden = [
    { y: 85, label: 'H1' },
    { y: 145, label: 'H2' },
    { y: 205, label: 'H3' },
    { y: 265, label: 'H4' },
  ];
  const outputs = [
    { y: 140, label: 'Out 1' },
    { y: 210, label: 'Out 2' },
  ];

  return (
    <svg
      viewBox="0 0 780 400"
      className="w-full max-w-3xl mx-auto h-auto select-none"
      role="img"
      aria-label="Artificial Neural Network Architecture Diagram"
    >
      <defs>
        <marker
          id="arrow-blue"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
        </marker>
        <marker
          id="arrow-amber"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706" />
        </marker>
        <marker
          id="arrow-slate"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b" />
        </marker>
      </defs>

      {/* Layer Column Headers */}
      <text x="125" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">
        Input Layer
      </text>
      <text x="390" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1e3a8a">
        Hidden Layer
      </text>
      <text x="645" y="28" textAnchor="middle" fontSize="13" fontWeight="700" fill="#065f46">
        Output Layer
      </text>

      {/* Hidden Layer Highlight Box */}
      <rect
        x="342"
        y="50"
        width="96"
        height="248"
        rx="16"
        fill="#eff6ff"
        stroke="#93c5fd"
        strokeWidth="1.5"
        strokeDasharray="5 4"
      />

      {/* Connections: Input -> Hidden */}
      {inputs.map((inp, i) =>
        hidden.map((hid, j) => (
          <line
            key={`ih-${i}-${j}`}
            x1="147"
            y1={inp.y}
            x2="370"
            y2={hid.y}
            stroke="#94a3b8"
            strokeWidth="1.35"
            opacity="0.75"
          />
        ))
      )}

      {/* Connections: Hidden -> Output */}
      {hidden.map((hid, i) =>
        outputs.map((out, j) => (
          <line
            key={`ho-${i}-${j}`}
            x1="410"
            y1={hid.y}
            x2="623"
            y2={out.y}
            stroke="#94a3b8"
            strokeWidth="1.35"
            opacity="0.75"
          />
        ))
      )}

      {/* Incoming Feature Arrows */}
      {inputs.map((inp, i) => (
        <line
          key={`in-arr-${i}`}
          x1="44"
          y1={inp.y}
          x2="98"
          y2={inp.y}
          stroke="#64748b"
          strokeWidth="1.6"
          markerEnd="url(#arrow-slate)"
        />
      ))}
      <text
        x="24"
        y="175"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#475569"
        transform="rotate(-90 24 175)"
      >
        Raw Input Features
      </text>

      {/* Outgoing Prediction Arrows */}
      {outputs.map((out, i) => (
        <line
          key={`out-arr-${i}`}
          x1="667"
          y1={out.y}
          x2="722"
          y2={out.y}
          stroke="#64748b"
          strokeWidth="1.6"
          markerEnd="url(#arrow-slate)"
        />
      ))}
      <text
        x="752"
        y="175"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="#065f46"
        transform="rotate(90 752 175)"
      >
        Final Predictions
      </text>

      {/* Bias Badge & Dashed Link */}
      <rect
        x="220"
        y="42"
        width="74"
        height="24"
        rx="12"
        fill="#fef3c7"
        stroke="#f59e0b"
        strokeWidth="1.4"
      />
      <text x="257" y="58" textAnchor="middle" fontSize="11" fontWeight="700" fill="#92400e">
        + Bias
      </text>
      <line
        x1="294"
        y1="56"
        x2="365"
        y2="78"
        stroke="#d97706"
        strokeWidth="1.5"
        strokeDasharray="4 3"
        markerEnd="url(#arrow-amber)"
      />

      {/* Weights Annotation Pill */}
      <rect
        x="197"
        y="274"
        width="124"
        height="24"
        rx="12"
        fill="#ffffff"
        stroke="#cbd5e1"
        strokeWidth="1.2"
      />
      <text x="259" y="290" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
        Weighted Connections
      </text>

      {/* Input Nodes */}
      {inputs.map((inp, i) => (
        <g key={`in-node-${i}`}>
          <circle cx="125" cy={inp.y} r="22" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2" />
          <text x="125" y={inp.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1e3a8a">
            {inp.label}
          </text>
        </g>
      ))}

      {/* Hidden Nodes */}
      {hidden.map((hid, i) => (
        <g key={`hid-node-${i}`}>
          <circle cx="390" cy={hid.y} r="20" fill="#1d4ed8" stroke="#1e3a8a" strokeWidth="2" />
          <text x="390" y={hid.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#ffffff">
            {hid.label}
          </text>
        </g>
      ))}

      {/* Output Nodes */}
      {outputs.map((out, i) => (
        <g key={`out-node-${i}`}>
          <circle cx="645" cy={out.y} r="22" fill="#d1fae5" stroke="#059669" strokeWidth="2" />
          <text x="645" y={out.y + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#065f46">
            {out.label}
          </text>
        </g>
      ))}

      {/* Hidden Layer Function Caption */}
      <text x="390" y="316" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1e40af">
        Each neuron combines Weighted Inputs + Bias → Activation Function
      </text>

      {/* Forward Propagation Arrow */}
      <line
        x1="125"
        y1="346"
        x2="645"
        y2="346"
        stroke="#1d4ed8"
        strokeWidth="2"
        markerEnd="url(#arrow-blue)"
      />
      <rect x="262" y="334" width="246" height="22" rx="6" fill="#ffffff" />
      <text x="385" y="349" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1d4ed8">
        Forward Propagation (Data → Prediction)
      </text>

      {/* Backpropagation Arrow */}
      <line
        x1="645"
        y1="378"
        x2="125"
        y2="378"
        stroke="#d97706"
        strokeWidth="2"
        strokeDasharray="6 4"
        markerEnd="url(#arrow-amber)"
      />
      <rect x="242" y="366" width="286" height="22" rx="6" fill="#ffffff" />
      <text x="385" y="381" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#b45309">
        Backpropagation (Adjusting Weights via Error)
      </text>
    </svg>
  );
};

const DIAGRAMS = {
  'ann-architecture': AnnArchitectureSvg,
  'logic-all-seven-gates': AllSevenGatesSvg,
  'logic-universal-basic': UniversalBasicGatesSvg,
  'logic-worked-universal': WorkedUniversalCircuitsSvg,
  'logic-worked-trace-nand': WorkedTraceAndOrNandSvg,
  'logic-half-adder': HalfAdderSvg,
  'logic-full-adder': FullAdderSvg,
  'logic-half-subtractor': HalfSubtractorSvg,
  'logic-full-subtractor': FullSubtractorSvg,
  'logic-cnot-gate': CnotGateSvg,
  'logic-2bit-comparator': TwoBitComparatorSvg,
  'logic-factory-alarm': FactoryAlarmSvg,
  'c12-board1-nand': Class12Board1NandSvg,
  'c12-board2-nor': Class12Board2NorSvg,
  'comb-encoder-4to2': Encoder4to2Svg,
  'comb-encoder-8to3': Encoder8to3Svg,
  'comb-decoder-2to4': Decoder2to4Svg,
  'comb-decoder-3to8': Decoder3to8Svg,
  'comb-mux-4to1': Mux4to1Svg,
  'comb-mux-8to1': Mux8to1Svg,
  'comb-xor-xnor-universal': XorXnorUniversalSvg,
  'c8-python-modes-types': PythonModesAndTypesSvg,
  'c8-python-indent-range': PythonIndentationAndRangeSvg,
  'c8-app-types': AppTypesComparisonSvg,
  'c8-app-lifecycle': AppDevLifecycleSvg,
  'arr-rmo-vs-cmo': RmoVsCmoSvg,
  'arr-derivation-geometry': AddressDerivationSvg,
  'arr-java-jagged-memory': Java2DHeapSvg,
  'arr-matrix-regions': MatrixRegionsSvg,
  'oop-five-inheritance-types': FiveInheritanceTypesSvg,
  'oop-constructor-chaining': ConstructorChainingSvg,
  'oop-access-visibility-matrix': AccessVisibilitySvg,
  'oop-polymorphism-dispatch': PolymorphismDispatchSvg,
  'c8-ai-domains': AiThreeDomainsSvg,
  'c8-ai-cycle-robot': AiProjectCycleAndRobotSvg,
  'comp-growth-curves': BigOGrowthCurvesSvg,
  'comp-asymptotic-bounds': AsymptoticNotationsSvg,
  'comp-integral-bounds': IntegralBoundsSvg,
  'expr-tree-stack-flow': ExpressionTreeStackSvg,
  'ds-stack-lifo': StackOperationsSvg,
  'ds-linear-queue-drift': LinearQueueDriftSvg,
  'ds-circular-queue-ring': CircularQueueRingSvg,
  'ds-deque-architecture': DequeEndsSvg,
  'c8-flowchart-symbols': FlowchartSymbolsSvg,
  'c8-flowchart-sequential': SequentialFlowchartSvg,
  'c8-flowchart-decision': DecisionFlowchartSvg,
  'c8-flowchart-loop': LoopFlowchartSvg,
  'll-singly-doubly-layout': SinglyDoublyLinkedListSvg,
  'll-stack-queue-layout': LinkedStackQueueSvg,
  'tree-binary-anatomy': BinaryTreeAnatomySvg,
  'tree-four-types': BinaryTreeTypesSvg,
  'tree-traversals-reconstruct': TreeTraversalsReconstructSvg,
  'c8-java-pipeline': JavaExecutionPipelineSvg,
  'c8-java-datatypes': JavaDataTypesTreeSvg,
  'c8-java-precedence': JavaOperatorPrecedenceSvg,
  'c8-java-if-ladder': ConditionalFlowDiagramsSvg,
  'c8-java-switch-fallthrough': SwitchFallThroughSvg,
  'mock1-binary-tree': Mock1BinaryTreeSvg,
  'mock2-binary-tree': Mock2BinaryTreeSvg,
  'c8-os-layers': OsLayerArchitectureSvg,
  'c8-booting-sequence': BootingSequenceSvg,
  'c8-cui-vs-gui': CuiVsGuiWimpSvg,
  'c8-net-types-scale': NetworkTypesScaleSvg,
  'c8-net-topologies': NetworkTopologiesSvg,
  'c8-cloud-models': CloudComputingModelsSvg,
  'c8-html-structure': HtmlDocumentTreeSvg,
  'c8-html-table-span': HtmlTableSpanSvg,
};

const isDynamicBinaryTreeDiagram = (diagram) =>
  Boolean(
    diagram &&
      (diagram.type === 'binary-tree' ||
        diagram.tree ||
        Array.isArray(diagram.nodes) ||
        (diagram.root !== undefined && Array.isArray(diagram.edges)))
  );

const DiagramBlock = ({ diagram }) => {
  if (!diagram) return null;

  const isBinaryTree = isDynamicBinaryTreeDiagram(diagram);
  const SvgComponent = !isBinaryTree ? DIAGRAMS[diagram.id] : null;
  if (!isBinaryTree && !SvgComponent) return null;

  return (
    <figure className="my-5 rounded-xl border border-gray-200 bg-white p-4 sm:p-6 shadow-sm">
      <div className="overflow-x-auto">
        {isBinaryTree ? (
          <BinaryTreeDiagram diagram={diagram} />
        ) : (
          <SvgComponent />
        )}
      </div>
      {diagram.caption && (
        <figcaption className="mt-3 pt-3 border-t border-gray-100 text-center text-xs font-semibold text-gray-600">
          {diagram.caption}
        </figcaption>
      )}
    </figure>
  );
};

export default DiagramBlock;
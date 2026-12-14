import { osGuiTopic } from './class8/osGui';
import { spreadsheetsChartsTopic } from './class8/spreadsheetsCharts';
import {javaFundamentalsTopic} from './class8/javaFundamentals'
import { algorithmsFlowchartsTopic } from './class8/algorithmsFlowcharts';
import { introOopJavaTopic } from './class9/introOopJava';
import { javaConditionalsTopic } from './class8/javaConditionals';
import { valuesDataTypesTopic } from './class9/valuesDataTypes';
import { operatorsInputMathTopic } from './class9/operatorsInputMath';
import { conditionalConstructsTopic } from './class9/conditionalConstructs';
import { pythonProgrammingTopic } from './class8/pythonProgramming';
import { appDevelopmentTopic } from './class8/appDevelopment';
import { networksCloudTopic } from './class8/networksCloud';
import { htmlWebDesignTopic } from './class8/htmlWebDesign';
import { aiRoboticsTopic } from './class8/aiRobotics';

import { iterativeConstructsTopic } from './class9/iterativeConstructs';
import { nestedLoopsPatternsTopic } from './class9/nestedLoopsPatterns';
import { computingEthicsTopic } from './class9/computingEthics';
import { class9MockPapersTopic } from './class9/mockPapers';

import { functionsTopic } from './class10/functions';
import { constructorsTopic } from './class10/constructors';
import { arrays1dTopic } from './class10/arrays1d';
import { arrays2dTopic } from './class10/arrays2d';
import { libraryClassesTopic } from './class10/libraryClasses';
import { stringsTopic } from './class10/strings';
import { inheritanceTopic } from './class10/inheritance';
import { mockPapersTopic } from './class10/mockPapers';

import { numberSystemsTopic } from './class11/numberSystems';
import { propositionalLogicTopic } from './class11/propositionalLogic';
import { oopExceptionsObjectsTopic } from './class11/oopExceptionsObjects';
import { arraysStringsIscTopic } from './class11/arraysStringsIsc';
import { recursionTopic } from './class11/recursion';
import { fileHandlingTopic } from './class11/fileHandling';
import { trendsAndEthicsTopic } from './class11/trendsAndEthics';
import { class11MockPapersTopic } from './class11/mockPapers';

import { booleanKmapsTopic } from './class12/booleanKmaps';
import { combinationalCircuitsTopic } from './class12/combinationalCircuits';
import { arraysMemoryPracticalTopic } from './class12/arraysMemoryPractical';
import { inheritanceInterfacesTopic } from './class12/inheritanceInterfaces';
import { complexityExpressionsTopic } from './class12/complexityExpressions';
import { stacksQueuesTopic } from './class12/stacksQueues';
import { linkedListsTreesTopic } from './class12/linkedListsTrees';
import { mockPapersTopic12 } from './class12/mockPapers';

export const SYLLABUS = [
  {
    id: 'class-8',
    label: 'Class 8',
    board: 'ICSE',
    topics: [
      osGuiTopic,
      spreadsheetsChartsTopic,
      algorithmsFlowchartsTopic,
      operatorsInputMathTopic,
      javaConditionalsTopic,
      pythonProgrammingTopic,
       appDevelopmentTopic,
       networksCloudTopic,
       htmlWebDesignTopic,
       aiRoboticsTopic 
    ],
  },
  {
    id: 'class-9',
    label: 'Class 9',
    board: 'ICSE',
    topics: [
      introOopJavaTopic,
      valuesDataTypesTopic,
      operatorsInputMathTopic,
      conditionalConstructsTopic,
      iterativeConstructsTopic,
      nestedLoopsPatternsTopic,
      computingEthicsTopic,
      class9MockPapersTopic,
    ],
  },
  {
    id: 'class-10',
    label: 'Class 10',
    board: 'ICSE',
    topics: [
      functionsTopic,
      constructorsTopic,
      arrays1dTopic,
      arrays2dTopic,
      libraryClassesTopic,
      stringsTopic,
      inheritanceTopic,
      mockPapersTopic,
    ],
  },
  {
    id: 'class-11',
    label: 'Class 11',
    board: 'ISC',
    topics: [
      numberSystemsTopic,
      propositionalLogicTopic,
      oopExceptionsObjectsTopic,
      arraysStringsIscTopic,
      recursionTopic,
      fileHandlingTopic,
      trendsAndEthicsTopic,
      class11MockPapersTopic,
    ],
  },
  {
    id: 'class-12',
    label: 'Class 12',
    board: 'ISC',
    topics: [
      booleanKmapsTopic,
      combinationalCircuitsTopic,
      arraysMemoryPracticalTopic,
      inheritanceInterfacesTopic,
      complexityExpressionsTopic,
      stacksQueuesTopic,
      linkedListsTreesTopic,
      mockPapersTopic12,
    ],
  },
  {
    id: 'degree',
    label: 'Degree / CS',
    board: 'B.Tech / BCA / MCA',
    topics: [],
  },
];
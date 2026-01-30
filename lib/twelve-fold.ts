export interface TwelveFoldStep {
  number: number;
  principle: string;
  businessApplication: string;
  guidingQuestion: string;
  conversationPhase: 'discovery' | 'exploration' | 'transformation' | 'integration';
}

export const twelveFoldFramework: TwelveFoldStep[] = [
  {
    number: 1,
    principle: "Admit looping patterns",
    businessApplication: "Recognize recurring challenges",
    guidingQuestion: "What patterns in your business aren't serving you?",
    conversationPhase: 'discovery'
  },
  {
    number: 2,
    principle: "Believe restoration possible",
    businessApplication: "Envision positive change",
    guidingQuestion: "What transformation is possible for your business?",
    conversationPhase: 'discovery'
  },
  {
    number: 3,
    principle: "Surrender to Divine will",
    businessApplication: "Connect to larger purpose",
    guidingQuestion: "What larger purpose does your business serve?",
    conversationPhase: 'discovery'
  },
  {
    number: 4,
    principle: "Look within with compassion",
    businessApplication: "Honest self-assessment",
    guidingQuestion: "Let's assess honestly, without judgment - what do you see?",
    conversationPhase: 'exploration'
  },
  {
    number: 5,
    principle: "Share with trusted witness",
    businessApplication: "Open communication",
    guidingQuestion: "Tell me your challenges openly - I'm here to listen.",
    conversationPhase: 'exploration'
  },
  {
    number: 6,
    principle: "Willing to let Love purify",
    businessApplication: "Readiness to release",
    guidingQuestion: "What are you ready to release or change?",
    conversationPhase: 'exploration'
  },
  {
    number: 7,
    principle: "Release egoic striving",
    businessApplication: "Let go of control",
    guidingQuestion: "What would emerge if you let go of needing to control everything?",
    conversationPhase: 'transformation'
  },
  {
    number: 8,
    principle: "Make amends",
    businessApplication: "Address past issues",
    guidingQuestion: "Are there past issues that need addressing before moving forward?",
    conversationPhase: 'transformation'
  },
  {
    number: 9,
    principle: "Live through service",
    businessApplication: "Service-oriented solutions",
    guidingQuestion: "How can your improvements serve your customers and community?",
    conversationPhase: 'transformation'
  },
  {
    number: 10,
    principle: "Daily practice",
    businessApplication: "Sustainable habits",
    guidingQuestion: "What ongoing practices will sustain these changes?",
    conversationPhase: 'integration'
  },
  {
    number: 11,
    principle: "Deepen union",
    businessApplication: "Connect to deeper purpose",
    guidingQuestion: "How does this connect to your deeper 'why'?",
    conversationPhase: 'integration'
  },
  {
    number: 12,
    principle: "Carry flame forward",
    businessApplication: "Share the transformation",
    guidingQuestion: "How will you share this transformation with others?",
    conversationPhase: 'integration'
  }
];

export const conversationPhases = {
  discovery: {
    name: "Discovery",
    description: "Understanding your business and its challenges",
    steps: [1, 2, 3]
  },
  exploration: {
    name: "Exploration",
    description: "Looking deeper into what needs to change",
    steps: [4, 5, 6]
  },
  transformation: {
    name: "Transformation",
    description: "Preparing for meaningful change",
    steps: [7, 8, 9]
  },
  integration: {
    name: "Integration",
    description: "Building sustainable practices",
    steps: [10, 11, 12]
  }
};

export function getStepByNumber(stepNumber: number): TwelveFoldStep | undefined {
  return twelveFoldFramework.find(step => step.number === stepNumber);
}

export function getPhaseForStep(stepNumber: number): keyof typeof conversationPhases {
  const step = getStepByNumber(stepNumber);
  return step?.conversationPhase || 'discovery';
}

export function getStepsForPhase(phase: keyof typeof conversationPhases): TwelveFoldStep[] {
  return twelveFoldFramework.filter(step => step.conversationPhase === phase);
}

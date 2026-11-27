import type { ComponentType } from 'react'
import { codeExamples } from '../../data/codeExamples'
import type { ChapterDef, PrincipleId, SectionDef } from '../../types'
import { CodeLesson } from '../code/CodeLesson'
import { CombinedDiagram } from '../diagrams/CombinedDiagram'
import { DependencyDiagram } from '../diagrams/DependencyDiagram'
import { InterfaceDiagram } from '../diagrams/InterfaceDiagram'
import { IntroDiagram } from '../diagrams/IntroDiagram'
import { ResponsibilityDiagram } from '../diagrams/ResponsibilityDiagram'
import { StrategyDiagram } from '../diagrams/StrategyDiagram'
import { SubstitutionDiagram } from '../diagrams/SubstitutionDiagram'
import { Quiz } from '../quiz/Quiz'
import { HeroSection } from '../sections/HeroSection'
import { OverviewSection } from '../sections/OverviewSection'
import { PracticeSection } from '../sections/PracticeSection'
import { PrincipleIntroSection } from '../sections/PrincipleIntroSection'
import { BalanceSection, ClosingSection, SummarySection } from '../sections/ReviewSections'
import { WhySection } from '../sections/WhySection'

const diagrams: Record<PrincipleId, ComponentType> = {
  srp: ResponsibilityDiagram,
  ocp: StrategyDiagram,
  lsp: SubstitutionDiagram,
  isp: InterfaceDiagram,
  dip: DependencyDiagram,
}

export function SectionContent({
  chapter,
  section,
  onStart,
  onPresent,
}: {
  chapter: ChapterDef
  section: SectionDef
  onStart?: () => void
  onPresent?: () => void
}) {
  const principle = chapter.principle
  switch (section.kind) {
    case 'hero':
      return <HeroSection onStart={onStart} onPresent={onPresent} />
    case 'why':
      return <WhySection />
    case 'introDiagram':
      return <IntroDiagram />
    case 'overview':
      return <OverviewSection />
    case 'principleIntro':
      return principle ? <PrincipleIntroSection id={principle} /> : null
    case 'diagram': {
      if (!principle) return null
      const Diagram = diagrams[principle]
      return <Diagram />
    }
    case 'code':
      return principle ? <CodeLesson example={codeExamples[principle]} /> : null
    case 'practice':
      return principle ? <PracticeSection id={principle} /> : null
    case 'combinedDiagram':
      return <CombinedDiagram />
    case 'combinedCode':
      return <CodeLesson example={codeExamples.combined} />
    case 'summary':
      return <SummarySection />
    case 'balance':
      return <BalanceSection />
    case 'quiz':
      return <Quiz />
    case 'closing':
      return <ClosingSection />
  }
}


import { HeroSection } from './_home/HeroSection'
import { AboutSection } from './_home/AboutSection'
import { ArchitectureSection } from './_home/ArchitectureSection'
import { GraphicsSection } from './_home/GraphicsSection'
import { InterestsSection } from './_home/InterestsSection'
import { CtaSection } from './_home/CtaSection'
import { SectionBreak } from '@/components/SectionBreak'

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <SectionBreak />
            <AboutSection />
            <SectionBreak />
            <ArchitectureSection />
            <SectionBreak />
            <GraphicsSection />
            <SectionBreak />
            <InterestsSection />
            <SectionBreak />
            <CtaSection />
        </>
    )
}

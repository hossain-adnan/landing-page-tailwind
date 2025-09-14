import ExpertiseCard from "../components/ExpertiseCard";

export default function MathSection() {
    return <section id="maths" className="bg-slate-950 text-white px-8 py-16 sm:py-20 md:py-24 w-full">
            <div className="flex flex-col gap-8 w-full mx-auto max-w-[1000px]">
                <p className="tag rank rounded-full w-fit px-4 py-3 mx-auto">from catch up to acceleration</p>
                <div className="flex flex-col gap-2 items-center text-center">
                    <h3 className="text-6xl sm:text-7xl md:text-8xl">What I Teach
                    </h3>
                    <p>I have the experience to teach you what you need to know</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-16 my-12">
                    <ExpertiseCard 
                        title={"NCEA"}
                        pointsArr={[
                            "Personalized support for Levels 1, 2, and 3",
                            "Focus on internal assessments, exams, and credits",
                            "Assistance with problem-solving techniques and past exam papers",
                            "Guidance on achieving Merit and Excellence standards"
                        ]}
                    />
                    <ExpertiseCard 
                        title={"International Baccalaureate"}
                        pointsArr={[
                            "Help with SL and HL maths curriculum",
                            "Tailored guidance for Internal Assessments (IA) and exam preparation",
                            "In-depth support for core concepts and optional topics",
                            "Effective strategies for high achievement in assessments"
                        ]}
                    />
                    <ExpertiseCard 
                        title={"Cambridge"}
                        pointsArr={[
                            "Tutoring for IGCSE, AS, and A-Level maths",
                            "Expert help with structured revision for exams",
                            "Targeted support for past papers, exam techniques, and challenging topics",
                            "Focus on problem-solving, reasoning, and conceptual understanding"
                        ]}
                    />
                    <ExpertiseCard 
                        title={"General"}
                        pointsArr={[
                            "Foundational maths support for all age groups",
                            "Build confidence in basic arithmetic, algebra, and geometry",
                            "Personalized learning pace and flexible tutoring plans",
                            "Focus on improving problem-solving and critical thinking skills",
                            "Preparation for general school exams and continuous assessment"
                        ]}
                    />
                </div>
                <button className="card-button-secondary text-3xl w-fit rounded-full px-6 py-4 mx-auto" >Book a session</button>
            </div>
        </section>
}
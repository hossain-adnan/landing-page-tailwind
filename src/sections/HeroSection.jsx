
function TagRank({ children }) {
    return <div className="tag rank rounded-full px-2 py-1 sm:py-1.5">{children}</div>
}

export default function HeroSection() {
    return(
        <section id="hero" className="flex flex-col gap-8 px-8 py-16 w-full max-w-[1000px]">
            <div className="flex flex-col gap-2 items-center text-center">
                <h2 className="text-6xl sm:text-7xl md:text-8xl">Achievement Into Excellence</h2>
                <h4 className="text-4xl sm:text-5xl md:text-6xl">and beyond</h4>
            </div>
            <p className="text-center max-w-[600px] mx-auto"><span >Book a one-on-one
                    private maths lesson</span> with James, a qualified Engineer and Math Teacher with over 13 years
                of tutoring experience.</p>
            <div className="max-w-[600px] flex items-center justify-center gap-4 mx-auto flex-wrap">
                <TagRank>NCEA IB & Cambridge</TagRank>
                <TagRank>Years 5 - 13</TagRank>
                <TagRank>In-person & Online</TagRank>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 w-fit my-6 mx-auto">
                <button className="card-button-secondary py-2 px-4 rounded-full text-xl sm:text-2xl md:text-3xl">What  I teach</button>
                <button className="card-button-primary py-2 px-4 rounded-full text-xl sm:text-2xl md:text-3xl">Book  a session</button>
            </div>
            <div className="flex flex-col items-center text-center w-fit mx-auto gap-4 py-4">
                <p className="indie text-slate-600">Scroll for more</p>
                <div className="w-0.5 h-[100px] bg-linear-to-b from-slate-400 to-transparent"></div>
            </div>
        </section>
    )
}



function Card({name, profession, reviews}) {
    return <div className="card rounded-2xl flex flex-col gap-8 p-4">
                <div className="flex justify-between">
                    <p className="indie text-3xl sm:text-4xl">{name}</p>
                    <p className="tag rank rounded-full">{profession}</p>
                </div>
                <p>
                    {reviews}
                </p>
            </div>
}

export default function ReviewSection() {
    return (
        <section id="reviews" className="flex flex-col gap-8 px-8 py-16 sm:py-20 md:py-24 max-w-[1000px] w-full mx-auto">
            <p className="tag rank rounded-full w-fit px-4 py-3 mx-auto">Stories of Success</p>
            <div className="flex flex-col gap-4 items-center">
                <h3 className="text-6xl sm:text-7xl md:text-8xl mx-auto text-center h-fit">What Students Say</h3>
                <p className="text-sm">See what my students say about our classes</p>
            </div>
            <div className="flex flex-col gap-8">
                <div className="grid grid-cols-1 md:grid-cols-3">
                    <Card 
                        name="Pierre"
                        profession="Student"
                        reviews="Algebra was really hard for me, and I was falling behind. But my tutor goes over everything slowly and doesn't make me feel dumb for asking questions. Now I actually understand what's going on in class, and my grades are getting better too."
                    />
                    <Card
                        name="Danielle"
                        profession="Student"
                        reviews="As someone who hasn't enjoyed maths before, James made it feel much easier and helped me make sense of what I am learning in class. Thanks James."
                    />
                    <Card
                        name="India"
                        profession="Student"
                        reviews="I needed help with maths because I do not like my teachers but I did not want to fail my final year exams. James really knew how to explain things in a way that I could understand and I ended up doing better than expected :D"
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2">
                    <Card
                        name="Olivia"
                        profession="Parent"
                        reviews="I wanted to find a tutor who could help advance my daughters mathematics ability beyond her current age level and stimulate"
                    />
                    <Card
                        name="Dough"
                        profession="Student"
                        reviews="I felt that school was starting to get more challenging and I was unable to pass all my exams without some extra assistance. My sessions with Bridget were very supportive and enjoyable and it helped make completing all my homework and studying super easy."
                    />
                </div>
            </div>
        </section>
    )
}
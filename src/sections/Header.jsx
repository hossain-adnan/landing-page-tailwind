
export default function Header() {
    return (
        <header className="flex justify-between gap-8 p-8 max-w-[1000px] mx-auto">
            <h1 className="text-2xl sm:text-3xl md:text-4xl">Auckland Maths Tutoring</h1>
            <button className="card-button-secondary px-4 py-2 rounded-full whitespace-nowrap opacity-0">Book a session</button>
            <div className="fixed right-8 top-8">
                <button className="card-button-secondary px-4 py-2 rounded-full whitespace-nowrap">Book a session</button>
            </div>
        </header>
    )
}

export default function ExpertiseCard({title, pointsArr}) {
    return (
        <div className="border border-solid border-slate-600 p-4 flex flex-col gap-4 rounded-lg hover:border-blue-400 group">
            <h4 className="bg-slate-950 -mt-8 w-fit border border-solid border-slate-600 rounded-lg p-4 text-3xl sm;text-4xl group-hover:border-blue-400">
                {title}</h4>
            {pointsArr.map(item => <p>&rarr; {item}</p>)}
        </div>
    )
}
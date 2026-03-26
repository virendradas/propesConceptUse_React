import { BookMarked } from "lucide-react";

export default function Card(props) {
    return (
            <div className="card border border-gray-300 w-[250px] h-[300px] p-5 bg-gray-50 rounded-lg flex flex-col justify-between">
                <div className="top flex justify-between items-center">
                    <img className="w-[40px] h-[40px] rounded-[50%]" src={props.logo} alt="logo" />
                    <div className="savaButton flex text-[0.8rem] text-gray-400 border pl-1 pr-1 pt-0.5 pb-0.5 rounded">Save <BookMarked size={20} color="lightgray" /></div>
                </div>
                <hr className="text-gray-400" />
                <div className="center">
                    <div className="brand flex gap-2 items-center">
                        <h1 className="text-[1.8rem]">{props.companyName}</h1>
                        <p className="text-gray-400 text-[0.8rem]">{props.postDate}</p>
                    </div>
                    <h1>{props.position}</h1>
                </div>
                <hr className="text-gray-400" />
                <div className="bottom flex justify-between">
                    <button className="pl-2 pr-2 p-0.5 rounded bg-gray-300 cursor-pointer hover:bg-gray-200">Show more</button>
                    <button className="pl-2 pr-2 p-0.5 rounded bg-gray-300 cursor-pointer hover:bg-gray-200">Apply now</button>
                </div>
            </div>
    )
}
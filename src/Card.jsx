export default function Card({head,body,img,buttonLabel,onAction}){
    return(
        <div className="flex rounded-lg gap-2  shadow-2xl border flex-col justify-around text-center">

            <div className="text-center">
                <img className="w-[100px] h-[100px] mx-auto " src={img}/>
            </div>
            <h1 className="font-extrabold ">{head}</h1>
            <p className="text-lg">${body}</p>
            <button className={`cursor-pointer rounded-full py-1  mx-auto p-1 my-1 ${buttonLabel == 'Add To Cart'?'bg-indigo-400':'bg-red-400'}`}
            onClick={onAction}>{buttonLabel}</button>
        </div>
    )
}
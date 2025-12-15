import { RiHomeLine } from "react-icons/ri";
import { LuFileJson } from "react-icons/lu";

export function Sidebar(){
    return(
        <div className="fixed top-0 left-0 h-[20%] md:h-screen flex flex-col gap-2.5 w-full md:w-[20%] bg-[#1A1A1A] z-50 overflow-hidden">
            <div className="flex h-full w-full rounded-xl border shadow-lg">
                <div className="flex flex-col gap-5 mt-6 ml-3.5 w-full">
                    <div className="flex text-[#F8F8FF] text-[25px] md:text-[20px] lg:text-[25px] items-center gap-2.5 w-full">
                        <LuFileJson/>
                        <div>JSONPlaceHolder</div>
                    </div>
                    <div className="flex text-[#F8F8FF] text-[20px] md:text-[15px] lg:text-[20px] items-center w-full gap-2.5">
                        <RiHomeLine />
                        <div>Home</div>
                    </div>
                </div>
            </div>
        </div>
    )
}
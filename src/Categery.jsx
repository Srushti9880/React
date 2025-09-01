import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineFoodBank } from "react-icons/md";
 const Categaries =[
    {
        id:1,
        title:"All",
       icon:<TiThSmallOutline className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:2,
        title:"Breakfast",
       icon:<MdOutlineFreeBreakfast className="w-[60px] h-[60px] text-green-600"/>

    },
    {
        id:3,
        title:"Soup",
        icon:<TbSoup  className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:4,
        title:"Pasta",
        icon:<CiBowlNoodles className="w-[60px] h-[60px] text-green-600"/>
    },
       {
        id:5,
        title:"Main_course",
        icon:<MdOutlineFoodBank className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:6,
        title:"Pizza",
        icon:<GiFullPizza className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:7,
        title:"Burger",
        icon:<GiHamburger className="w-[60px] h-[60px] text-green-600"/>
    }
]

export default Categaries;
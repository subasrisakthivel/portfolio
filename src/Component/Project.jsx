import bloodImg from '../assets/blood.png';
import evImg from '../assets/ev.png';
export default function Project(){
    return(
        <section className="flex  flex-col justify-center py-20  py-20 px-5 bg-blue-700 text-white">
            <div className="w-1/2">
              <div className="flex justify-center">
                 <h1 className="text-4xl border-b-4 border-blue-800 w-[130px]">Projects</h1> 
               </div>
            </div>
            <div className="w-1/2 ">
            <div className="flex  py-10 px-10 gap-5">
                <img  className= 'h-[200px]' src={bloodImg}/>
                <img src={evImg} />
            </div>
                
            </div >
        </section>

)
}
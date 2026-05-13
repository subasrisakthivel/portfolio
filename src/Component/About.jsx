import AboutImg from '../assets/about.png';
export default function About(){
    return(
        <section className="flex  bg-blue-800 px-10">
            <div className='w-1/2 py-5'>
                <img  className='' src={AboutImg} />
            </div>
            <div className='w-1/2 flex justify-center'>
                <div className='flex flex-col justify-center text-white px-5'>
                    <h1 className='text-4xl px-5'>About Me</h1>
                    <p className='px-5 py-4'>Hi, My name is Subasri. I am a web developer. I build beautiful Websites with React.js and Taillwindcss.</p>
                    <p className='px-5'>I am proficient in Frontend skills like React.js, Javascript,Tailwindcss, Html and many more. </p>
                    <p className='px-5'>I am proficient in Frontend skills like React.js, Javascript,Tailwindcss, Html and many more. </p>
                </div>
            </div>
        </section>
    )
}
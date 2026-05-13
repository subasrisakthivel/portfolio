import HeroImg from "../assets/hero.png";
import { FaTwitter, FaFacebook, FaLinkedinIn } from "react-icons/fa";

export const Hero = () => {
  return (
    <section className="flex px-5 py-32 bg-blue-900 justify-center items-center">
      
      
      <div className="w-1/2 text-white">
        <h1 className="text-6xl font-bold">
          Hi <br /> I'm Subasri
        </h1>

        <p className="text-2xl mt-4">I'm a Full Stack Developer</p>

     
        <div className="flex py-6">
          <a href="#" className="pr-5 hover:text-black">
            <FaTwitter size={30} />
          </a>

          <a href="#" className="pr-5 hover:text-black">
            <FaFacebook size={30} />
          </a>

          <a href="#" className="pr-5 hover:text-black">
            <FaLinkedinIn size={30} />
          </a>
        </div>
      </div>

      
      <img className="w-1/4" src={HeroImg} alt="Hero" />

    </section>
  );
};
import { Bars3Icon } from '@heroicons/react/24/solid'

export const Navbar = () => {
  return (
    <header className="bg-sky-950 text-white flex justify-between  px-5 py-2">
        <h5 className="font-bold text-2xl">Portfolio</h5>
        <nav>
          <ul className="flex">
            <li className="px-5"><a href="#">Home</a></li>
            <li className="px-5"><a href="">About</a></li> 
            <li className="px-5"><a href="">Project</a></li>
            <li className="px-5"><a href="">Contact</a></li>
          </ul>
        </nav>
    </header>

  )
}

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center py-6 px-10 bg-white shadow-md fixed w-full top-0">
      <h1 className="text-2xl font-bold text-blue-600 tracking-wider">HASNAT.</h1>
      <ul className="flex space-x-8 font-medium text-gray-700">
        <li className="hover:text-blue-600 cursor-pointer">Home</li>
        <li className="hover:text-blue-600 cursor-pointer">Projects</li>
        <li className="hover:text-blue-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;

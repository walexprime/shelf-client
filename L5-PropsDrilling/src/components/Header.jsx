import { FaBookOpen } from "react-icons/fa";

const Header = ({title, subtitle = " "}) => {
  return (
   <header className="border-b border-gray-200 bg-white">
   <div className="mx-auto max-w-5xl px-4 py-6">
     <h1 className="text-3xl font-bold text-indigo-600">
        <FaBookOpen  className="mr-2 inline-block" aria-hidden="true" />
        {title}
    </h1>
  {subtitle &&  <p className="mt-1 text-gray-500"> {subtitle}</p>}
   </div>
   </header>
  );
};

export default Header;

import { FaRegCopyright } from "react-icons/fa6";
const Footer = ({appName}) => {

    const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
        <p className="flex items-center justify-center gap-1.5">
            <FaRegCopyright/>
            {year} {appName}
        </p>
    </footer>
  )
}

export default Footer

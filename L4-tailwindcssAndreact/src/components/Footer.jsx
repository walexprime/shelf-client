import { FaRegCopyright } from "react-icons/fa6";
const Footer = () => {

    const year = new Date().getFullYear()
  return (
    <footer className="border-t border-gray-200 bg-white py-4 text-center text-sm text-gray-500">
        <p className="flex item-center justify-center gap-1.5">
            <FaRegCopyright/>
            {year} shelf
        </p>
    </footer>
  )
}

export default Footer

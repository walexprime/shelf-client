import { Outlet  } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function Layout({shelf}) {
    return (
        <div
        className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Header/>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
            {/* The mathched child route renders here */}
        <Outlet context={shelf} />
        </main>
        <Footer appName="shelf"/>
        </div>
    );
}

export default Layout;
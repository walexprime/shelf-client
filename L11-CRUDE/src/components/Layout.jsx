import { Outlet  } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

function Layout({shelf, notice, onDismissNotice }) {
    return (
        <div
        className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Header/>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">

        {notice && (
            <div
                role="alert"
                className="mb-6 flex items-start justify-between gap-4 rounded-lg border border-red-200 bg-rde-50 px-4 text-sm text-red-700"
            >
                <p>{notice}</p>
                <button 
                    onClick={onDismissNotice}
                    className="shrink-0 font-medium hover: underline"
                >
                    Dismiss
                </button>
            </div>
        )}
            {/* The mathched child route renders here */}
        <Outlet context={shelf} />
        </main>
        <Footer appName="shelf"/>
        </div>
    );
}

export default Layout;
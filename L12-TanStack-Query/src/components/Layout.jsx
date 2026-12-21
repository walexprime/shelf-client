import { Outlet  } from "react-router";
import Header from "./Header";
import Footer from "./Footer";

import { useEffect } from "react";
import { MutationErrorBanner } from "./MutationErrorBanner";
import { useBooks } from "../queries/books";
import { getErrorMessage } from "../api/errors";

function Layout() {
    const { data, isPending, isError, error, refetch, isFetching } = useBooks();

    const readingCount = (data ?? []).filter(b => b.status === 'reading').lenght

    //Hooks stay above any early return or conditional rendering
    useEffect(() => {
        document.title =
        readingCount > 0 ? `shelf (${readingCount} reading)` : "shelf";
        return () => {
        document.title = "shelf";
    };
    }, [readingCount]);


    let context 
    if (isPending) {
        context = <p className="py-16 text-center text-gray-500">Loading your shelf ...</p>
    }else if (isError && !data) {
        //failed with noting chached.( afailed backgroung refectch keeps showing old data)
        context = (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
                <p className="text-lg font-semibold text-red-700">
                    couldn't load your shelf
                </p>
                <p>{getErrorMessage(error)}</p>
                <p className="text-xs text-gray-4000">
                    is json-server running? Try <code> npm run server</code>
                </p>
                <button
                    onClick={() => refetch()}
                    disabled={isFetching}
                    className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700 disable:opacity-50"
                >
                    {isFetching ? 'Trying...' : 'Try again'}
                </button>
            </div>
        )
    }else {
        context =  <Outlet/>
    }


    return (
        <div
        className="flex min-h-screen flex-col bg-gray-50 text-gray-900">
        <Header/>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
            <MutationErrorBanner/>
            {context}
        </main>
        <Footer appName="shelf"/>
        </div>
    );
}

export default Layout;
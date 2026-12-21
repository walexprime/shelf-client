import {  useMutationState } from "@tanstack/react-query";
import { useState } from "react";
import { getErrorMessage } from "../api/errors";

export function MutationErrorBanner() {
    // ignore failure from before this component mounted
    const [dismissedAt, setDismissedAt] = useState(() => Date.now())

    const failures = useMutationState({
        filters: { status: 'error'},
        select: mutation => ({
            at: mutation.state.submittedAt,
            error: mutation.state.error,
        })
    })

    const latest = failures.at(-1)
    if(! latest || latest.at <= dismissedAt) return null

    return(
        <div
            role="alert"
            className="mb-6 flex items-start justify-between gap-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
            <p>Your change could not be saved. {getErrorMessage(latest.error)}</p>
            <button
                onClick={() => setDismissedAt(Date.now())}
                className="shrink-0 font-medium hover:undrline"
            >
                Dismiss
            </button>
        </div>
    )
}
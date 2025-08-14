var Y41 = E(($45, QPA) => {
    var {
        addAbortListener: CjQ
    } = e4(), {
        RequestAbortedError: HjQ
    } = E5(), xn = Symbol("kListener"), rN = Symbol("kSignal");

    function APA(A) {
        if (A.abort) A.abort(A[rN]?.reason);
        else A.reason = A[rN]?.reason ?? new HjQ;
        BPA(A)
    }

    function zjQ(A, B) {
        if (A.reason = null, A[rN] = null, A[xn] = null, !B) return;
        if (B.aborted) {
            APA(A);
            return
        }
        A[rN] = B, A[xn] = () => {
            APA(A)
        }, CjQ(A[rN], A[xn])
    }

    function BPA(A) {
        if (!A[rN]) return;
        if ("removeEventListener" in A[rN]) A[rN].removeEventListener("abort", A[xn]);
        else A[rN].removeListener("abort", A[xn]);
        A[rN] = null, A[xn] = null
    }
    QPA.exports = {
        addSignal: zjQ,
        removeSignal: BPA
    }
});
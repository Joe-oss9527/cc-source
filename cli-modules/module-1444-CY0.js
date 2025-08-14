var CY0 = E((jj2) => {
    Object.defineProperty(jj2, "__esModule", {
        value: !0
    });
    jj2.loggingErrorHandler = void 0;
    var z06 = JQ();

    function E06() {
        return (A) => {
            z06.diag.error(U06(A))
        }
    }
    jj2.loggingErrorHandler = E06;

    function U06(A) {
        if (typeof A === "string") return A;
        else return JSON.stringify(w06(A))
    }

    function w06(A) {
        let B = {},
            Q = A;
        while (Q !== null) Object.getOwnPropertyNames(Q).forEach((Z) => {
            if (B[Z]) return;
            let D = Q[Z];
            if (D) B[Z] = String(D)
        }), Q = Object.getPrototypeOf(Q);
        return B
    }
});
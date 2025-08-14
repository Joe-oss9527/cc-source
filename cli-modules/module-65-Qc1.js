var Qc1 = E((dv0) => {
    Object.defineProperty(dv0, "__esModule", {
        value: !0
    });

    function B49(A) {
        let B = void 0,
            Q = A[0],
            Z = 1;
        while (Z < A.length) {
            let D = A[Z],
                G = A[Z + 1];
            if (Z += 2, (D === "optionalAccess" || D === "optionalCall") && Q == null) return;
            if (D === "access" || D === "optionalAccess") B = Q, Q = G(Q);
            else if (D === "call" || D === "optionalCall") Q = G((...F) => Q.call(B, ...F)), B = void 0
        }
        return Q
    }
    dv0._optionalChain = B49
});
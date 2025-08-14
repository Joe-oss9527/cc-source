var Bc1 = E((gv0) => {
    Object.defineProperty(gv0, "__esModule", {
        value: !0
    });
    async function rQ9(A) {
        let B = void 0,
            Q = A[0],
            Z = 1;
        while (Z < A.length) {
            let D = A[Z],
                G = A[Z + 1];
            if (Z += 2, (D === "optionalAccess" || D === "optionalCall") && Q == null) return;
            if (D === "access" || D === "optionalAccess") B = Q, Q = await G(Q);
            else if (D === "call" || D === "optionalCall") Q = await G((...F) => Q.call(B, ...F)), B = void 0
        }
        return Q
    }
    gv0._asyncOptionalChain = rQ9
});
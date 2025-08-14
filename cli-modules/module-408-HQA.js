var HQA = E((ei9) => {
    function si9(A, B) {
        return CQA(A, B)
    }

    function CQA(A, B, Q) {
        let Z, D = {};
        for (let G = 0; G < A.length; G++) {
            let F = A[G],
                I = ri9(F),
                Y = "";
            if (Q === void 0) Y = I;
            else Y = Q + "." + I;
            if (I === B.textNodeName)
                if (Z === void 0) Z = F[I];
                else Z += "" + F[I];
            else if (I === void 0) continue;
            else if (F[I]) {
                let W = CQA(F[I], B, Y),
                    J = ti9(W, B);
                if (F[":@"]) oi9(W, F[":@"], Y, B);
                else if (Object.keys(W).length === 1 && W[B.textNodeName] !== void 0 && !B.alwaysCreateTextNode) W = W[B.textNodeName];
                else if (Object.keys(W).length === 0)
                    if (B.alwaysCreateTextNode) W[B.textNodeName] = "";
                    else W = "";
                if (D[I] !== void 0 && D.hasOwnProperty(I)) {
                    if (!Array.isArray(D[I])) D[I] = [D[I]];
                    D[I].push(W)
                } else if (B.isArray(I, Y, J)) D[I] = [W];
                else D[I] = W
            }
        }
        if (typeof Z === "string") {
            if (Z.length > 0) D[B.textNodeName] = Z
        } else if (Z !== void 0) D[B.textNodeName] = Z;
        return D
    }

    function ri9(A) {
        let B = Object.keys(A);
        for (let Q = 0; Q < B.length; Q++) {
            let Z = B[Q];
            if (Z !== ":@") return Z
        }
    }

    function oi9(A, B, Q, Z) {
        if (B) {
            let D = Object.keys(B),
                G = D.length;
            for (let F = 0; F < G; F++) {
                let I = D[F];
                if (Z.isArray(I, Q + "." + I, !0, !0)) A[I] = [B[I]];
                else A[I] = B[I]
            }
        }
    }

    function ti9(A, B) {
        let {
            textNodeName: Q
        } = B, Z = Object.keys(A).length;
        if (Z === 0) return !0;
        if (Z === 1 && (A[Q] || typeof A[Q] === "boolean" || A[Q] === 0)) return !0;
        return !1
    }
    ei9.prettify = si9
});
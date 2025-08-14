var iPB = E((pX3, pPB) => {
    var cG1 = gN0();

    function pF8(A, B) {
        if (A = cG1.trimRight(A), A[A.length - 1] !== ";") A += ";";
        var Q = A.length,
            Z = !1,
            D = 0,
            G = 0,
            F = "";

        function I() {
            if (!Z) {
                var J = cG1.trim(A.slice(D, G)),
                    X = J.indexOf(":");
                if (X !== -1) {
                    var V = cG1.trim(J.slice(0, X)),
                        K = cG1.trim(J.slice(X + 1));
                    if (V) {
                        var C = B(D, F.length, V, K, J);
                        if (C) F += C + "; "
                    }
                }
            }
            D = G + 1
        }
        for (; G < Q; G++) {
            var Y = A[G];
            if (Y === "/" && A[G + 1] === "*") {
                var W = A.indexOf("*/", G + 2);
                if (W === -1) break;
                G = W + 1, D = G + 1, Z = !1
            } else if (Y === "(") Z = !0;
            else if (Y === ")") Z = !1;
            else if (Y === ";")
                if (Z);
                else I();
            else if (Y === `
`) I()
        }
        return cG1.trim(F)
    }
    pPB.exports = pF8
});
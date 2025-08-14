var cK0 = E((Nn5, A6B) => {
    var dK0 = mK0(),
        wT6 = e4B(),
        Xe = {},
        $T6 = Object.keys(dK0);

    function qT6(A) {
        let B = function(...Q) {
            let Z = Q[0];
            if (Z === void 0 || Z === null) return Z;
            if (Z.length > 1) Q = Z;
            return A(Q)
        };
        if ("conversion" in A) B.conversion = A.conversion;
        return B
    }

    function NT6(A) {
        let B = function(...Q) {
            let Z = Q[0];
            if (Z === void 0 || Z === null) return Z;
            if (Z.length > 1) Q = Z;
            let D = A(Q);
            if (typeof D === "object")
                for (let G = D.length, F = 0; F < G; F++) D[F] = Math.round(D[F]);
            return D
        };
        if ("conversion" in A) B.conversion = A.conversion;
        return B
    }
    $T6.forEach((A) => {
        Xe[A] = {}, Object.defineProperty(Xe[A], "channels", {
            value: dK0[A].channels
        }), Object.defineProperty(Xe[A], "labels", {
            value: dK0[A].labels
        });
        let B = wT6(A);
        Object.keys(B).forEach((Z) => {
            let D = B[Z];
            Xe[A][Z] = NT6(D), Xe[A][Z].raw = qT6(D)
        })
    });
    A6B.exports = Xe
});
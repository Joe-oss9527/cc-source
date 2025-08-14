var WW0 = E((Sg5, ul2) => {
    ul2.exports = jI6;

    function jI6(A, B) {
        var Q = new Array(arguments.length - 1),
            Z = 0,
            D = 2,
            G = !0;
        while (D < arguments.length) Q[Z++] = arguments[D++];
        return new Promise(function F(I, Y) {
            Q[Z] = function W(J) {
                if (G)
                    if (G = !1, J) Y(J);
                    else {
                        var X = new Array(arguments.length - 1),
                            V = 0;
                        while (V < X.length) X[V++] = arguments[V];
                        I.apply(null, X)
                    }
            };
            try {
                A.apply(B || null, Q)
            } catch (W) {
                if (G) G = !1, Y(W)
            }
        })
    }
});
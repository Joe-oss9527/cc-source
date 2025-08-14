var s7B = E((c13, a7B) => {
    var n7B = YJ(),
        y_6 = (A, B, Q, Z, D) => {
            if (typeof Q === "string") D = Z, Z = Q, Q = void 0;
            try {
                return new n7B(A instanceof n7B ? A.version : A, Q).inc(B, Z, D).version
            } catch (G) {
                return null
            }
        };
    a7B.exports = y_6
});
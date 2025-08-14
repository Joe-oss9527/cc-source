var Dp2 = E((xg5, Zp2) => {
    Zp2.exports = kI6;

    function kI6(A, B, Q) {
        var Z = Q || 8192,
            D = Z >>> 1,
            G = null,
            F = Z;
        return function I(Y) {
            if (Y < 1 || Y > D) return A(Y);
            if (F + Y > Z) G = A(Z), F = 0;
            var W = B.call(G, F, F += Y);
            if (F & 7) F = (F | 7) + 1;
            return W
        }
    }
});
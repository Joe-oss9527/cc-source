var oy1 = E((G03, yZB) => {
    var Yx6 = YJ(),
        jZB = i71(),
        {
            ANY: Wx6
        } = jZB,
        Jx6 = kE(),
        Xx6 = We(),
        PZB = l71(),
        SZB = Jj1(),
        Vx6 = Xj1(),
        Kx6 = c71(),
        Cx6 = (A, B, Q, Z) => {
            A = new Yx6(A, Z), B = new Jx6(B, Z);
            let D, G, F, I, Y;
            switch (Q) {
                case ">":
                    D = PZB, G = Vx6, F = SZB, I = ">", Y = ">=";
                    break;
                case "<":
                    D = SZB, G = Kx6, F = PZB, I = "<", Y = "<=";
                    break;
                default:
                    throw new TypeError('Must provide a hilo val of "<" or ">"')
            }
            if (Xx6(A, B, Z)) return !1;
            for (let W = 0; W < B.set.length; ++W) {
                let J = B.set[W],
                    X = null,
                    V = null;
                if (J.forEach((K) => {
                        if (K.semver === Wx6) K = new jZB(">=0.0.0");
                        if (X = X || K, V = V || K, D(K.semver, X.semver, Z)) X = K;
                        else if (F(K.semver, V.semver, Z)) V = K
                    }), X.operator === I || X.operator === Y) return !1;
                if ((!V.operator || V.operator === I) && G(A, V.semver)) return !1;
                else if (V.operator === Y && F(A, V.semver)) return !1
            }
            return !0
        };
    yZB.exports = Cx6
});
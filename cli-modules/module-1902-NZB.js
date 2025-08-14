var NZB = E((Q03, qZB) => {
    var Bx6 = YJ(),
        Qx6 = kE(),
        Zx6 = (A, B, Q) => {
            let Z = null,
                D = null,
                G = null;
            try {
                G = new Qx6(B, Q)
            } catch (F) {
                return null
            }
            return A.forEach((F) => {
                if (G.test(F)) {
                    if (!Z || D.compare(F) === 1) Z = F, D = new Bx6(Z, Q)
                }
            }), Z
        };
    qZB.exports = Zx6
});
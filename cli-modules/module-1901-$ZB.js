var $ZB = E((B03, wZB) => {
    var t_6 = YJ(),
        e_6 = kE(),
        Ax6 = (A, B, Q) => {
            let Z = null,
                D = null,
                G = null;
            try {
                G = new e_6(B, Q)
            } catch (F) {
                return null
            }
            return A.forEach((F) => {
                if (G.test(F)) {
                    if (!Z || D.compare(F) === -1) Z = F, D = new t_6(Z, Q)
                }
            }), Z
        };
    wZB.exports = Ax6
});
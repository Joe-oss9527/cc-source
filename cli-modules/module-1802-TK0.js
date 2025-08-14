var TK0 = E((ai5, sQB) => {
    var nQB = /^[0-9]+$/,
        aQB = (A, B) => {
            let Q = nQB.test(A),
                Z = nQB.test(B);
            if (Q && Z) A = +A, B = +B;
            return A === B ? 0 : Q && !Z ? -1 : Z && !Q ? 1 : A < B ? -1 : 1
        },
        dR6 = (A, B) => aQB(B, A);
    sQB.exports = {
        compareIdentifiers: aQB,
        rcompareIdentifiers: dR6
    }
});
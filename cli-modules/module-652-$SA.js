var $SA = E((v45, wSA) => {
    var gyQ = WU1();
    wSA.exports = (A) => {
        let B = A?.maxRedirections;
        return (Q) => {
            return function Z(D, G) {
                let {
                    maxRedirections: F = B,
                    ...I
                } = D;
                if (!F) return Q(D, G);
                let Y = new gyQ(Q, F, D, G);
                return Q(I, Y)
            }
        }
    }
});
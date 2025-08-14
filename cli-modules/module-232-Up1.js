var Up1 = E((Hp8, DV1) => {
    var yi0 = Hp1(),
        dT9 = zp1(),
        cT9 = Ep1();
    DV1.exports = lT9;
    DV1.exports.ascending = ki0;
    DV1.exports.descending = pT9;

    function lT9(A, B, Q, Z) {
        var D = dT9(A, Q);
        return yi0(A, B, D, function G(F, I) {
            if (F) {
                Z(F, I);
                return
            }
            if (D.index++, D.index < (D.keyedList || A).length) {
                yi0(A, B, D, G);
                return
            }
            Z(null, D.results)
        }), cT9.bind(D, Z)
    }

    function ki0(A, B) {
        return A < B ? -1 : A > B ? 1 : 0
    }

    function pT9(A, B) {
        return -1 * ki0(A, B)
    }
});
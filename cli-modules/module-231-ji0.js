var ji0 = E((Cp8, Si0) => {
    var hT9 = Hp1(),
        gT9 = zp1(),
        uT9 = Ep1();
    Si0.exports = mT9;

    function mT9(A, B, Q) {
        var Z = gT9(A);
        while (Z.index < (Z.keyedList || A).length) hT9(A, B, Z, function(D, G) {
            if (D) {
                Q(D, G);
                return
            }
            if (Object.keys(Z.jobs).length === 0) {
                Q(null, Z.results);
                return
            }
        }), Z.index++;
        return uT9.bind(Z, Q)
    }
});
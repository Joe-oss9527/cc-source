var Hp1 = E((Xp8, Oi0) => {
    var Ri0 = Kp1(),
        yT9 = Cp1();
    Oi0.exports = kT9;

    function kT9(A, B, Q, Z) {
        var D = Q.keyedList ? Q.keyedList[Q.index] : Q.index;
        Q.jobs[D] = _T9(B, D, A[D], function(G, F) {
            if (!(D in Q.jobs)) return;
            if (delete Q.jobs[D], G) yT9(Q);
            else Q.results[D] = F;
            Z(G, Q.results)
        })
    }

    function _T9(A, B, Q, Z) {
        var D;
        if (A.length == 2) D = A(Q, Ri0(Z));
        else D = A(Q, B, Ri0(Z));
        return D
    }
});
var wb1 = E((Ub1, uN0) => {
    var oPB = hN0(),
        tPB = rPB();

    function aF8(A, B) {
        var Q = new tPB(B);
        return Q.process(A)
    }
    Ub1 = uN0.exports = aF8;
    Ub1.FilterCSS = tPB;
    for (Eb1 in oPB) Ub1[Eb1] = oPB[Eb1];
    var Eb1;
    if (typeof window !== "undefined") window.filterCSS = uN0.exports
});
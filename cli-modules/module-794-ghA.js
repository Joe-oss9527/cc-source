var ghA = E((fhA) => {
    Object.defineProperty(fhA, "__esModule", {
        value: !0
    });
    fhA.merge = void 0;
    var upQ = ba(),
        mpQ = W4(),
        dpQ = bw(),
        bhA = SV(),
        cpQ = KT();

    function lpQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = bhA.popScheduler(A),
            Z = bhA.popNumber(A, 1 / 0),
            D = A;
        return !D.length ? dpQ.EMPTY : D.length === 1 ? mpQ.innerFrom(D[0]) : upQ.mergeAll(Z)(cpQ.from(D, Q))
    }
    fhA.merge = lpQ
});
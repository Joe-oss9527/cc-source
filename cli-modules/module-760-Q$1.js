var Q$1 = E((DfA) => {
    Object.defineProperty(DfA, "__esModule", {
        value: !0
    });
    DfA.of = void 0;
    var zcQ = SV(),
        EcQ = KT();

    function UcQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        var Q = zcQ.popScheduler(A);
        return EcQ.from(A, Q)
    }
    DfA.of = UcQ
});
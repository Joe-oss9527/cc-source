var SV = E((IbA) => {
    Object.defineProperty(IbA, "__esModule", {
        value: !0
    });
    IbA.popNumber = IbA.popScheduler = IbA.popResultSelector = void 0;
    var lmQ = l5(),
        pmQ = B61();

    function BB0(A) {
        return A[A.length - 1]
    }

    function imQ(A) {
        return lmQ.isFunction(BB0(A)) ? A.pop() : void 0
    }
    IbA.popResultSelector = imQ;

    function nmQ(A) {
        return pmQ.isScheduler(BB0(A)) ? A.pop() : void 0
    }
    IbA.popScheduler = nmQ;

    function amQ(A, B) {
        return typeof BB0(A) === "number" ? A.pop() : B
    }
    IbA.popNumber = amQ
});
var e41 = E((dxA) => {
    Object.defineProperty(dxA, "__esModule", {
        value: !0
    });
    dxA.pipeFromArray = dxA.pipe = void 0;
    var QuQ = PY();

    function ZuQ() {
        var A = [];
        for (var B = 0; B < arguments.length; B++) A[B] = arguments[B];
        return mxA(A)
    }
    dxA.pipe = ZuQ;

    function mxA(A) {
        if (A.length === 0) return QuQ.identity;
        if (A.length === 1) return A[0];
        return function B(Q) {
            return A.reduce(function(Z, D) {
                return D(Z)
            }, Q)
        }
    }
    dxA.pipeFromArray = mxA
});
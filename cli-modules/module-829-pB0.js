var pB0 = E((IuA) => {
    Object.defineProperty(IuA, "__esModule", {
        value: !0
    });
    IuA.count = void 0;
    var WaQ = wg();

    function JaQ(A) {
        return WaQ.reduce(function(B, Q, Z) {
            return !A || A(Q, Z) ? B + 1 : B
        }, 0)
    }
    IuA.count = JaQ
});
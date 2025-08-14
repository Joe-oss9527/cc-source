var WL = E((GhA) => {
    Object.defineProperty(GhA, "__esModule", {
        value: !0
    });
    GhA.mergeMap = void 0;
    var xlQ = CT(),
        vlQ = W4(),
        blQ = FB(),
        flQ = F$1(),
        hlQ = l5();

    function DhA(A, B, Q) {
        if (Q === void 0) Q = 1 / 0;
        if (hlQ.isFunction(B)) return DhA(function(Z, D) {
            return xlQ.map(function(G, F) {
                return B(Z, G, D, F)
            })(vlQ.innerFrom(A(Z, D)))
        }, Q);
        else if (typeof B === "number") Q = B;
        return blQ.operate(function(Z, D) {
            return flQ.mergeInternals(Z, D, A, Q)
        })
    }
    GhA.mergeMap = DhA
});
var K90 = E((MmA) => {
    Object.defineProperty(MmA, "__esModule", {
        value: !0
    });
    MmA.mergeMapTo = void 0;
    var LmA = WL(),
        UrQ = l5();

    function wrQ(A, B, Q) {
        if (Q === void 0) Q = 1 / 0;
        if (UrQ.isFunction(B)) return LmA.mergeMap(function() {
            return A
        }, B, Q);
        if (typeof B === "number") Q = B;
        return LmA.mergeMap(function() {
            return A
        }, Q)
    }
    MmA.mergeMapTo = wrQ
});
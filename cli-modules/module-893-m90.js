var m90 = E((udA) => {
    Object.defineProperty(udA, "__esModule", {
        value: !0
    });
    udA.switchMapTo = void 0;
    var gdA = ia(),
        PtQ = l5();

    function StQ(A, B) {
        return PtQ.isFunction(B) ? gdA.switchMap(function() {
            return A
        }, B) : gdA.switchMap(function() {
            return A
        })
    }
    udA.switchMapTo = StQ
});
var X$1 = E((ogA) => {
    Object.defineProperty(ogA, "__esModule", {
        value: !0
    });
    ogA.concatMap = void 0;
    var rgA = WL(),
        unQ = l5();

    function mnQ(A, B) {
        return unQ.isFunction(B) ? rgA.mergeMap(A, B, 1) : rgA.mergeMap(A, 1)
    }
    ogA.concatMap = mnQ
});
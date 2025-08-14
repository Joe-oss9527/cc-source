var dB0 = E((AuA) => {
    Object.defineProperty(AuA, "__esModule", {
        value: !0
    });
    AuA.concatMapTo = void 0;
    var egA = X$1(),
        dnQ = l5();

    function cnQ(A, B) {
        return dnQ.isFunction(B) ? egA.concatMap(function() {
            return A
        }, B) : egA.concatMap(function() {
            return A
        })
    }
    AuA.concatMapTo = cnQ
});
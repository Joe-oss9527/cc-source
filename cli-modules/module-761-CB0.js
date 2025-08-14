var CB0 = E((FfA) => {
    Object.defineProperty(FfA, "__esModule", {
        value: !0
    });
    FfA.throwError = void 0;
    var wcQ = I3(),
        $cQ = l5();

    function qcQ(A, B) {
        var Q = $cQ.isFunction(A) ? A : function() {
                return A
            },
            Z = function(D) {
                return D.error(Q())
            };
        return new wcQ.Observable(B ? function(D) {
            return B.schedule(Z, 0, D)
        } : Z)
    }
    FfA.throwError = qcQ
});
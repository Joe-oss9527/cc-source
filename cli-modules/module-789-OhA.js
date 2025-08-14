var OhA = E((MhA) => {
    Object.defineProperty(MhA, "__esModule", {
        value: !0
    });
    MhA.fromEventPattern = void 0;
    var NpQ = I3(),
        LpQ = l5(),
        MpQ = Mk();

    function LhA(A, B, Q) {
        if (Q) return LhA(A, B).pipe(MpQ.mapOneOrManyArgs(Q));
        return new NpQ.Observable(function(Z) {
            var D = function() {
                    var F = [];
                    for (var I = 0; I < arguments.length; I++) F[I] = arguments[I];
                    return Z.next(F.length === 1 ? F[0] : F)
                },
                G = A(D);
            return LpQ.isFunction(B) ? function() {
                return B(D, G)
            } : void 0
        })
    }
    MhA.fromEventPattern = LhA
});
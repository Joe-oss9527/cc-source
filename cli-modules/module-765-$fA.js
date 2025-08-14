var $fA = E((UfA) => {
    Object.defineProperty(UfA, "__esModule", {
        value: !0
    });
    UfA.lastValueFrom = void 0;
    var kcQ = Nk();

    function _cQ(A, B) {
        var Q = typeof B === "object";
        return new Promise(function(Z, D) {
            var G = !1,
                F;
            A.subscribe({
                next: function(I) {
                    F = I, G = !0
                },
                error: D,
                complete: function() {
                    if (G) Z(F);
                    else if (Q) Z(B.defaultValue);
                    else D(new kcQ.EmptyError)
                }
            })
        })
    }
    UfA.lastValueFrom = _cQ
});
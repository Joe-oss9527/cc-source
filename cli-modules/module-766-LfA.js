var LfA = E((qfA) => {
    Object.defineProperty(qfA, "__esModule", {
        value: !0
    });
    qfA.firstValueFrom = void 0;
    var xcQ = Nk(),
        vcQ = za();

    function bcQ(A, B) {
        var Q = typeof B === "object";
        return new Promise(function(Z, D) {
            var G = new vcQ.SafeSubscriber({
                next: function(F) {
                    Z(F), G.unsubscribe()
                },
                error: D,
                complete: function() {
                    if (Q) Z(B.defaultValue);
                    else D(new xcQ.EmptyError)
                }
            });
            A.subscribe(G)
        })
    }
    qfA.firstValueFrom = bcQ
});
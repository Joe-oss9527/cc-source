var Y90 = E((HmA) => {
    Object.defineProperty(HmA, "__esModule", {
        value: !0
    });
    HmA.last = void 0;
    var DrQ = Nk(),
        GrQ = HT(),
        FrQ = w$1(),
        IrQ = la(),
        YrQ = da(),
        WrQ = PY();

    function JrQ(A, B) {
        var Q = arguments.length >= 2;
        return function(Z) {
            return Z.pipe(A ? GrQ.filter(function(D, G) {
                return A(D, G, Z)
            }) : WrQ.identity, FrQ.takeLast(1), Q ? YrQ.defaultIfEmpty(B) : IrQ.throwIfEmpty(function() {
                return new DrQ.EmptyError
            }))
        }
    }
    HmA.last = JrQ
});
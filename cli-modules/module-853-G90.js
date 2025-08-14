var G90 = E((YmA) => {
    Object.defineProperty(YmA, "__esModule", {
        value: !0
    });
    YmA.first = void 0;
    var hsQ = Nk(),
        gsQ = HT(),
        usQ = ca(),
        msQ = da(),
        dsQ = la(),
        csQ = PY();

    function lsQ(A, B) {
        var Q = arguments.length >= 2;
        return function(Z) {
            return Z.pipe(A ? gsQ.filter(function(D, G) {
                return A(D, G, Z)
            }) : csQ.identity, usQ.take(1), Q ? msQ.defaultIfEmpty(B) : dsQ.throwIfEmpty(function() {
                return new hsQ.EmptyError
            }))
        }
    }
    YmA.first = lsQ
});
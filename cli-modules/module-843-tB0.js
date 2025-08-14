var tB0 = E((uuA) => {
    Object.defineProperty(uuA, "__esModule", {
        value: !0
    });
    uuA.elementAt = void 0;
    var guA = HB0(),
        IsQ = HT(),
        YsQ = la(),
        WsQ = da(),
        JsQ = ca();

    function XsQ(A, B) {
        if (A < 0) throw new guA.ArgumentOutOfRangeError;
        var Q = arguments.length >= 2;
        return function(Z) {
            return Z.pipe(IsQ.filter(function(D, G) {
                return G === A
            }), JsQ.take(1), Q ? WsQ.defaultIfEmpty(B) : YsQ.throwIfEmpty(function() {
                return new guA.ArgumentOutOfRangeError
            }))
        }
    }
    uuA.elementAt = XsQ
});
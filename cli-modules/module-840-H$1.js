var H$1 = E((_uA) => {
    Object.defineProperty(_uA, "__esModule", {
        value: !0
    });
    _uA.distinctUntilChanged = void 0;
    var saQ = PY(),
        raQ = FB(),
        oaQ = U9();

    function taQ(A, B) {
        if (B === void 0) B = saQ.identity;
        return A = A !== null && A !== void 0 ? A : eaQ, raQ.operate(function(Q, Z) {
            var D, G = !0;
            Q.subscribe(oaQ.createOperatorSubscriber(Z, function(F) {
                var I = B(F);
                if (G || !A(D, I)) G = !1, D = I, Z.next(F)
            }))
        })
    }
    _uA.distinctUntilChanged = taQ;

    function eaQ(A, B) {
        return A === B
    }
});
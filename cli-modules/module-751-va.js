var va = E((xbA) => {
    Object.defineProperty(xbA, "__esModule", {
        value: !0
    });
    xbA.subscribeOn = void 0;
    var kdQ = FB();

    function _dQ(A, B) {
        if (B === void 0) B = 0;
        return kdQ.operate(function(Q, Z) {
            Z.add(A.schedule(function() {
                return Q.subscribe(Z)
            }, B))
        })
    }
    xbA.subscribeOn = _dQ
});
var E90 = E((SmA) => {
    Object.defineProperty(SmA, "__esModule", {
        value: !0
    });
    SmA.min = void 0;
    var _rQ = wg(),
        xrQ = l5();

    function vrQ(A) {
        return _rQ.reduce(xrQ.isFunction(A) ? function(B, Q) {
            return A(B, Q) < 0 ? B : Q
        } : function(B, Q) {
            return B < Q ? B : Q
        })
    }
    SmA.min = vrQ
});
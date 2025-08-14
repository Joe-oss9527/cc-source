var bcA = E((xcA) => {
    Object.defineProperty(xcA, "__esModule", {
        value: !0
    });
    xcA.partition = void 0;
    var Q24 = OB0(),
        _cA = HT();

    function Z24(A, B) {
        return function(Q) {
            return [_cA.filter(A, B)(Q), _cA.filter(Q24.not(A, B))(Q)]
        }
    }
    xcA.partition = Z24
});
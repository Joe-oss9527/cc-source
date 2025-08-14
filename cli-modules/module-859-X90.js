var X90 = E((wmA) => {
    Object.defineProperty(wmA, "__esModule", {
        value: !0
    });
    wmA.max = void 0;
    var CrQ = wg(),
        HrQ = l5();

    function zrQ(A) {
        return CrQ.reduce(HrQ.isFunction(A) ? function(B, Q) {
            return A(B, Q) > 0 ? B : Q
        } : function(B, Q) {
            return B > Q ? B : Q
        })
    }
    wmA.max = zrQ
});
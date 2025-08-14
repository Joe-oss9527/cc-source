var oB0 = E((vuA) => {
    Object.defineProperty(vuA, "__esModule", {
        value: !0
    });
    vuA.distinctUntilKeyChanged = void 0;
    var AsQ = H$1();

    function BsQ(A, B) {
        return AsQ.distinctUntilChanged(function(Q, Z) {
            return B ? B(Q[A], Z[A]) : Q[A] === Z[A]
        })
    }
    vuA.distinctUntilKeyChanged = BsQ
});
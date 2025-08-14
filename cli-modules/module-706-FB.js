var FB = E((axA) => {
    Object.defineProperty(axA, "__esModule", {
        value: !0
    });
    axA.operate = axA.hasLift = void 0;
    var KuQ = l5();

    function nxA(A) {
        return KuQ.isFunction(A === null || A === void 0 ? void 0 : A.lift)
    }
    axA.hasLift = nxA;

    function CuQ(A) {
        return function(B) {
            if (nxA(B)) return B.lift(function(Q) {
                try {
                    return A(Q, this)
                } catch (Z) {
                    this.error(Z)
                }
            });
            throw new TypeError("Unable to lift unknown Observable type")
        }
    }
    axA.operate = CuQ
});
var Rc1 = E((xb0) => {
    Object.defineProperty(xb0, "__esModule", {
        value: !0
    });
    var OZ9 = EA();

    function TZ9(A, B, Q = () => {}) {
        let Z;
        try {
            Z = A()
        } catch (D) {
            throw B(D), Q(), D
        }
        return PZ9(Z, B, Q)
    }

    function PZ9(A, B, Q) {
        if (OZ9.isThenable(A)) return A.then((Z) => {
            return Q(), Z
        }, (Z) => {
            throw B(Z), Q(), Z
        });
        return Q(), A
    }
    xb0.handleCallbackErrors = TZ9
});
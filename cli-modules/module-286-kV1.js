var kV1 = E((ys0) => {
    Object.defineProperty(ys0, "__esModule", {
        value: !0
    });
    ys0._isTypeMatch = ys0._typeOf = void 0;

    function Hy9(A) {
        return Array.isArray(A) ? "array" : typeof A
    }
    ys0._typeOf = Hy9;

    function zy9(A, B) {
        let Q = (Z) => Array.isArray(Z) ? "array" : typeof Z;
        return Q(A) === Q(B)
    }
    ys0._isTypeMatch = zy9
});
var Bh0 = E((Ah0) => {
    Object.defineProperty(Ah0, "__esModule", {
        value: !0
    });

    function VI9(A, B) {
        let Q = B && HI9(B) ? B.getClient() : B,
            Z = Q && Q.getDsn(),
            D = Q && Q.getOptions().tunnel;
        return CI9(A, Z) || KI9(A, D)
    }

    function KI9(A, B) {
        if (!B) return !1;
        return ef0(A) === ef0(B)
    }

    function CI9(A, B) {
        return B ? A.includes(B.host) : !1
    }

    function ef0(A) {
        return A[A.length - 1] === "/" ? A.slice(0, -1) : A
    }

    function HI9(A) {
        return A.getClient !== void 0
    }
    Ah0.isSentryRequestUrl = VI9
});
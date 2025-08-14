var _8A = E((y8A) => {
    Object.defineProperty(y8A, "__esModule", {
        value: !0
    });
    y8A.default = void 0;
    var S8A = j8A(P8A()),
        Pt9 = j8A(Qs1()),
        St9 = O91();

    function j8A(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function jt9(A, B, Q) {
        if (S8A.default.randomUUID && !B && !A) return S8A.default.randomUUID();
        A = A || {};
        let Z = A.random || (A.rng || Pt9.default)();
        if (Z[6] = Z[6] & 15 | 64, Z[8] = Z[8] & 63 | 128, B) {
            Q = Q || 0;
            for (let D = 0; D < 16; ++D) B[Q + D] = Z[D];
            return B
        }
        return St9.unsafeStringify(Z)
    }
    var yt9 = jt9;
    y8A.default = yt9
});
var Is1 = E((E8A) => {
    Object.defineProperty(E8A, "__esModule", {
        value: !0
    });
    E8A.URL = E8A.DNS = void 0;
    E8A.default = Ct9;
    var Jt9 = O91(),
        Xt9 = Vt9(Fs1());

    function Vt9(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function Kt9(A) {
        A = unescape(encodeURIComponent(A));
        let B = [];
        for (let Q = 0; Q < A.length; ++Q) B.push(A.charCodeAt(Q));
        return B
    }
    var H8A = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
    E8A.DNS = H8A;
    var z8A = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
    E8A.URL = z8A;

    function Ct9(A, B, Q) {
        function Z(D, G, F, I) {
            var Y;
            if (typeof D === "string") D = Kt9(D);
            if (typeof G === "string") G = Xt9.default(G);
            if (((Y = G) === null || Y === void 0 ? void 0 : Y.length) !== 16) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
            let W = new Uint8Array(16 + D.length);
            if (W.set(G), W.set(D, G.length), W = Q(W), W[6] = W[6] & 15 | B, W[8] = W[8] & 63 | 128, F) {
                I = I || 0;
                for (let J = 0; J < 16; ++J) F[I + J] = W[J];
                return F
            }
            return Jt9.unsafeStringify(W)
        }
        try {
            Z.name = A
        } catch (D) {}
        return Z.DNS = H8A, Z.URL = z8A, Z
    }
});
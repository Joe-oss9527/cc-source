var GO2 = E((ZO2) => {
    Object.defineProperty(ZO2, "__esModule", {
        value: !0
    });
    ZO2.isCompatible = ZO2._makeCompatibilityCheck = void 0;
    var Co4 = eF0(),
        BO2 = /^(\d+)\.(\d+)\.(\d+)(-(.+))?$/;

    function QO2(A) {
        let B = new Set([A]),
            Q = new Set,
            Z = A.match(BO2);
        if (!Z) return () => !1;
        let D = {
            major: +Z[1],
            minor: +Z[2],
            patch: +Z[3],
            prerelease: Z[4]
        };
        if (D.prerelease != null) return function I(Y) {
            return Y === A
        };

        function G(I) {
            return Q.add(I), !1
        }

        function F(I) {
            return B.add(I), !0
        }
        return function I(Y) {
            if (B.has(Y)) return !0;
            if (Q.has(Y)) return !1;
            let W = Y.match(BO2);
            if (!W) return G(Y);
            let J = {
                major: +W[1],
                minor: +W[2],
                patch: +W[3],
                prerelease: W[4]
            };
            if (J.prerelease != null) return G(Y);
            if (D.major !== J.major) return G(Y);
            if (D.major === 0) {
                if (D.minor === J.minor && D.patch <= J.patch) return F(Y);
                return G(Y)
            }
            if (D.minor <= J.minor) return F(Y);
            return G(Y)
        }
    }
    ZO2._makeCompatibilityCheck = QO2;
    ZO2.isCompatible = QO2(Co4.VERSION)
});
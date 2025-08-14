var Sj2 = E((Tj2) => {
    Object.defineProperty(Tj2, "__esModule", {
        value: !0
    });
    Tj2.isAttributeValue = Tj2.isAttributeKey = Tj2.sanitizeAttributes = void 0;
    var Lj2 = JQ();

    function V06(A) {
        let B = {};
        if (typeof A !== "object" || A == null) return B;
        for (let [Q, Z] of Object.entries(A)) {
            if (!Mj2(Q)) {
                Lj2.diag.warn(`Invalid attribute key: ${Q}`);
                continue
            }
            if (!Rj2(Z)) {
                Lj2.diag.warn(`Invalid attribute value set for key: ${Q}`);
                continue
            }
            if (Array.isArray(Z)) B[Q] = Z.slice();
            else B[Q] = Z
        }
        return B
    }
    Tj2.sanitizeAttributes = V06;

    function Mj2(A) {
        return typeof A === "string" && A.length > 0
    }
    Tj2.isAttributeKey = Mj2;

    function Rj2(A) {
        if (A == null) return !0;
        if (Array.isArray(A)) return K06(A);
        return Oj2(A)
    }
    Tj2.isAttributeValue = Rj2;

    function K06(A) {
        let B;
        for (let Q of A) {
            if (Q == null) continue;
            if (!B) {
                if (Oj2(Q)) {
                    B = typeof Q;
                    continue
                }
                return !1
            }
            if (typeof Q === B) continue;
            return !1
        }
        return !0
    }

    function Oj2(A) {
        switch (typeof A) {
            case "number":
            case "boolean":
            case "string":
                return !0
        }
        return !1
    }
});
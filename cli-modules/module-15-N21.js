var N21 = E((C_0) => {
    Object.defineProperty(C_0, "__esModule", {
        value: !0
    });
    var sW1 = lH();

    function M19(A, B = 0) {
        if (typeof A !== "string" || B === 0) return A;
        return A.length <= B ? A : `${A.slice(0,B)}...`
    }

    function R19(A, B) {
        let Q = A,
            Z = Q.length;
        if (Z <= 150) return Q;
        if (B > Z) B = Z;
        let D = Math.max(B - 60, 0);
        if (D < 5) D = 0;
        let G = Math.min(D + 140, Z);
        if (G > Z - 5) G = Z;
        if (G === Z) D = Math.max(G - 140, 0);
        if (Q = Q.slice(D, G), D > 0) Q = `'{snip} ${Q}`;
        if (G < Z) Q += " {snip}";
        return Q
    }

    function O19(A, B) {
        if (!Array.isArray(A)) return "";
        let Q = [];
        for (let Z = 0; Z < A.length; Z++) {
            let D = A[Z];
            try {
                if (sW1.isVueViewModel(D)) Q.push("[VueViewModel]");
                else Q.push(String(D))
            } catch (G) {
                Q.push("[value cannot be serialized]")
            }
        }
        return Q.join(B)
    }

    function K_0(A, B, Q = !1) {
        if (!sW1.isString(A)) return !1;
        if (sW1.isRegExp(B)) return B.test(A);
        if (sW1.isString(B)) return Q ? A === B : A.includes(B);
        return !1
    }

    function T19(A, B = [], Q = !1) {
        return B.some((Z) => K_0(A, Z, Q))
    }
    C_0.isMatchingPattern = K_0;
    C_0.safeJoin = O19;
    C_0.snipLine = R19;
    C_0.stringMatchesSomePattern = T19;
    C_0.truncate = M19
});
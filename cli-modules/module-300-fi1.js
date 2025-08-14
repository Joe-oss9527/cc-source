var fi1 = E((zr0) => {
    Object.defineProperty(zr0, "__esModule", {
        value: !0
    });
    zr0._getFullUserHash = zr0._normalizeUser = void 0;
    var Uk9 = $p(),
        wk9 = hW();

    function $k9(A, B, Q) {
        try {
            let Z = JSON.parse(JSON.stringify(A));
            if (B != null && B.environment != null) Z.statsigEnvironment = B.environment;
            else if (Q != null) Z.statsigEnvironment = {
                tier: Q
            };
            return Z
        } catch (Z) {
            return wk9.Log.error("Failed to JSON.stringify user"), {
                statsigEnvironment: void 0
            }
        }
    }
    zr0._normalizeUser = $k9;

    function qk9(A) {
        return A ? Uk9._DJB2Object(A) : null
    }
    zr0._getFullUserHash = qk9
});
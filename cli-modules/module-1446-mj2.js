var mj2 = E((gj2) => {
    Object.defineProperty(gj2, "__esModule", {
        value: !0
    });
    gj2.getStringListFromEnv = gj2.getBooleanFromEnv = gj2.getStringFromEnv = gj2.getNumberFromEnv = void 0;
    var bj2 = JQ(),
        fj2 = W1("util");

    function M06(A) {
        let B = process.env[A];
        if (B == null || B.trim() === "") return;
        let Q = Number(B);
        if (isNaN(Q)) {
            bj2.diag.warn(`Unknown value ${fj2.inspect(B)} for ${A}, expected a number, using defaults`);
            return
        }
        return Q
    }
    gj2.getNumberFromEnv = M06;

    function hj2(A) {
        let B = process.env[A];
        if (B == null || B.trim() === "") return;
        return B
    }
    gj2.getStringFromEnv = hj2;

    function R06(A) {
        let B = process.env[A]?.trim().toLowerCase();
        if (B == null || B === "") return !1;
        if (B === "true") return !0;
        else if (B === "false") return !1;
        else return bj2.diag.warn(`Unknown value ${fj2.inspect(B)} for ${A}, expected 'true' or 'false', falling back to 'false' (default)`), !1
    }
    gj2.getBooleanFromEnv = R06;

    function O06(A) {
        return hj2(A)?.split(",").map((B) => B.trim()).filter((B) => B !== "")
    }
    gj2.getStringListFromEnv = O06
});
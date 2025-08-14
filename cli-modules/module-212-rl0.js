var rl0 = E((sl0) => {
    Object.defineProperty(sl0, "__esModule", {
        value: !0
    });
    var pl0 = jQ(),
        sl1 = EA(),
        al1 = sl1.GLOBAL_OBJ,
        GN9 = 7,
        il0 = "ContextLines",
        FN9 = (A = {}) => {
            let B = A.frameContextLines != null ? A.frameContextLines : GN9;
            return {
                name: il0,
                setupOnce() {},
                processEvent(Q) {
                    return YN9(Q, B)
                }
            }
        },
        nl0 = pl0.defineIntegration(FN9),
        IN9 = pl0.convertIntegrationFnToClass(il0, nl0);

    function YN9(A, B) {
        let Q = al1.document,
            Z = al1.location && sl1.stripUrlQueryAndFragment(al1.location.href);
        if (!Q || !Z) return A;
        let D = A.exception && A.exception.values;
        if (!D || !D.length) return A;
        let G = Q.documentElement.innerHTML;
        if (!G) return A;
        let F = ["<!DOCTYPE html>", "<html>", ...G.split(`
`), "</html>"];
        return D.forEach((I) => {
            let Y = I.stacktrace;
            if (Y && Y.frames) Y.frames = Y.frames.map((W) => al0(W, F, Z, B))
        }), A
    }

    function al0(A, B, Q, Z) {
        if (A.filename !== Q || !A.lineno || !B.length) return A;
        return sl1.addContextToFrame(B, A, Z), A
    }
    sl0.ContextLines = IN9;
    sl0.applySourceContextToFrame = al0;
    sl0.contextLinesIntegration = nl0
});
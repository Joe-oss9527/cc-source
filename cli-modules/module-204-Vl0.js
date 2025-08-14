var Vl0 = E((Xl0) => {
    Object.defineProperty(Xl0, "__esModule", {
        value: !0
    });
    var Yl0 = jQ(),
        By = EA(),
        Eq9 = KB1(),
        Wl0 = "ExtraErrorData",
        Uq9 = (A = {}) => {
            let B = A.depth || 3,
                Q = A.captureErrorCause || !1;
            return {
                name: Wl0,
                setupOnce() {},
                processEvent(Z, D) {
                    return $q9(Z, D, B, Q)
                }
            }
        },
        Jl0 = Yl0.defineIntegration(Uq9),
        wq9 = Yl0.convertIntegrationFnToClass(Wl0, Jl0);

    function $q9(A, B = {}, Q, Z) {
        if (!B.originalException || !By.isError(B.originalException)) return A;
        let D = B.originalException.name || B.originalException.constructor.name,
            G = qq9(B.originalException, Z);
        if (G) {
            let F = {
                    ...A.contexts
                },
                I = By.normalize(G, Q);
            if (By.isPlainObject(I)) By.addNonEnumerableProperty(I, "__sentry_skip_normalization__", !0), F[D] = I;
            return {
                ...A,
                contexts: F
            }
        }
        return A
    }

    function qq9(A, B) {
        try {
            let Q = ["name", "message", "stack", "line", "column", "fileName", "lineNumber", "columnNumber", "toJSON"],
                Z = {};
            for (let D of Object.keys(A)) {
                if (Q.indexOf(D) !== -1) continue;
                let G = A[D];
                Z[D] = By.isError(G) ? G.toString() : G
            }
            if (B && A.cause !== void 0) Z.cause = By.isError(A.cause) ? A.cause.toString() : A.cause;
            if (typeof A.toJSON === "function") {
                let D = A.toJSON();
                for (let G of Object.keys(D)) {
                    let F = D[G];
                    Z[G] = By.isError(F) ? F.toString() : F
                }
            }
            return Z
        } catch (Q) {
            Eq9.DEBUG_BUILD && By.logger.error("Unable to extract extra data from the Error object:", Q)
        }
        return null
    }
    Xl0.ExtraErrorData = wq9;
    Xl0.extraErrorDataIntegration = Jl0
});
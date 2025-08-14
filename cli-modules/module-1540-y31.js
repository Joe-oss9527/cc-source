var y31 = E((Ul2) => {
    Object.defineProperty(Ul2, "__esModule", {
        value: !0
    });
    Ul2.getSharedConfigurationDefaults = Ul2.mergeOtlpSharedConfigurationWithDefaults = Ul2.wrapStaticHeadersInFunction = Ul2.validateTimeoutMillis = void 0;

    function El2(A) {
        if (Number.isFinite(A) && A > 0) return A;
        throw new Error(`Configuration: timeoutMillis is invalid, expected number greater than 0 (actual: '${A}')`)
    }
    Ul2.validateTimeoutMillis = El2;

    function tF6(A) {
        if (A == null) return;
        return () => A
    }
    Ul2.wrapStaticHeadersInFunction = tF6;

    function eF6(A, B, Q) {
        return {
            timeoutMillis: El2(A.timeoutMillis ?? B.timeoutMillis ?? Q.timeoutMillis),
            concurrencyLimit: A.concurrencyLimit ?? B.concurrencyLimit ?? Q.concurrencyLimit,
            compression: A.compression ?? B.compression ?? Q.compression
        }
    }
    Ul2.mergeOtlpSharedConfigurationWithDefaults = eF6;

    function AI6() {
        return {
            timeoutMillis: 1e4,
            concurrencyLimit: 30,
            compression: "none"
        }
    }
    Ul2.getSharedConfigurationDefaults = AI6
});
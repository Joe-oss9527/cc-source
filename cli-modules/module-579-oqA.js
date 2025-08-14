var oqA = E((sqA) => {
    Object.defineProperty(sqA, "__esModule", {
        value: !0
    });
    sqA.resolveRuntimeExtensions = void 0;
    var pqA = KQ1(),
        iqA = wE1(),
        nqA = KD(),
        aqA = lqA(),
        b$Q = (A, B) => {
            let Q = Object.assign(pqA.getAwsRegionExtensionConfiguration(A), nqA.getDefaultExtensionConfiguration(A), iqA.getHttpHandlerExtensionConfiguration(A), aqA.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, pqA.resolveAwsRegionExtensionConfiguration(Q), nqA.resolveDefaultRuntimeConfig(Q), iqA.resolveHttpHandlerRuntimeConfig(Q), aqA.resolveHttpAuthRuntimeConfig(Q))
        };
    sqA.resolveRuntimeExtensions = b$Q
});
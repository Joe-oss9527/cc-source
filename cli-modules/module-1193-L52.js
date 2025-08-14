var L52 = E((q52) => {
    Object.defineProperty(q52, "__esModule", {
        value: !0
    });
    q52.resolveRuntimeExtensions = void 0;
    var E52 = H81(),
        U52 = tJ(),
        w52 = m4(),
        $52 = z52(),
        PU4 = (A, B) => {
            let Q = Object.assign(E52.getAwsRegionExtensionConfiguration(A), w52.getDefaultExtensionConfiguration(A), U52.getHttpHandlerExtensionConfiguration(A), $52.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, E52.resolveAwsRegionExtensionConfiguration(Q), w52.resolveDefaultRuntimeConfig(Q), U52.resolveHttpHandlerRuntimeConfig(Q), $52.resolveHttpAuthRuntimeConfig(Q))
        };
    q52.resolveRuntimeExtensions = PU4
});
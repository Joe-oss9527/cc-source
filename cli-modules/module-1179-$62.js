var $62 = E((U62) => {
    Object.defineProperty(U62, "__esModule", {
        value: !0
    });
    U62.resolveRuntimeExtensions = void 0;
    var C62 = H81(),
        H62 = tJ(),
        z62 = m4(),
        E62 = K62(),
        lH4 = (A, B) => {
            let Q = Object.assign(C62.getAwsRegionExtensionConfiguration(A), z62.getDefaultExtensionConfiguration(A), H62.getHttpHandlerExtensionConfiguration(A), E62.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, C62.resolveAwsRegionExtensionConfiguration(Q), z62.resolveDefaultRuntimeConfig(Q), H62.resolveHttpHandlerRuntimeConfig(Q), E62.resolveHttpAuthRuntimeConfig(Q))
        };
    U62.resolveRuntimeExtensions = lH4
});
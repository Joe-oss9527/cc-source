var ZW2 = E((BW2) => {
    Object.defineProperty(BW2, "__esModule", {
        value: !0
    });
    BW2.resolveRuntimeExtensions = void 0;
    var oY2 = f81(),
        tY2 = xV(),
        eY2 = E6(),
        AW2 = rY2(),
        ES4 = (A, B) => {
            let Q = Object.assign(oY2.getAwsRegionExtensionConfiguration(A), eY2.getDefaultExtensionConfiguration(A), tY2.getHttpHandlerExtensionConfiguration(A), AW2.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, oY2.resolveAwsRegionExtensionConfiguration(Q), eY2.resolveDefaultRuntimeConfig(Q), tY2.resolveHttpHandlerRuntimeConfig(Q), AW2.resolveHttpAuthRuntimeConfig(Q))
        };
    BW2.resolveRuntimeExtensions = ES4
});
var UGA = E((zGA) => {
    Object.defineProperty(zGA, "__esModule", {
        value: !0
    });
    zGA.resolveRuntimeExtensions = void 0;
    var VGA = k91(),
        KGA = VV(),
        CGA = C6(),
        HGA = XGA(),
        gQQ = (A, B) => {
            let Q = Object.assign(VGA.getAwsRegionExtensionConfiguration(A), CGA.getDefaultExtensionConfiguration(A), KGA.getHttpHandlerExtensionConfiguration(A), HGA.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, VGA.resolveAwsRegionExtensionConfiguration(Q), CGA.resolveDefaultRuntimeConfig(Q), KGA.resolveHttpHandlerRuntimeConfig(Q), HGA.resolveHttpAuthRuntimeConfig(Q))
        };
    zGA.resolveRuntimeExtensions = gQQ
});
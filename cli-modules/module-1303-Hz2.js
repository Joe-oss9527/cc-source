var Hz2 = E((Kz2) => {
    Object.defineProperty(Kz2, "__esModule", {
        value: !0
    });
    Kz2.resolveRuntimeExtensions = void 0;
    var Wz2 = mM1(),
        Jz2 = TC(),
        Xz2 = M8(),
        Vz2 = Yz2(),
        xg4 = (A, B) => {
            let Q = Object.assign(Wz2.getAwsRegionExtensionConfiguration(A), Xz2.getDefaultExtensionConfiguration(A), Jz2.getHttpHandlerExtensionConfiguration(A), Vz2.getHttpAuthExtensionConfiguration(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, Wz2.resolveAwsRegionExtensionConfiguration(Q), Xz2.resolveDefaultRuntimeConfig(Q), Jz2.resolveHttpHandlerRuntimeConfig(Q), Vz2.resolveHttpAuthRuntimeConfig(Q))
        };
    Kz2.resolveRuntimeExtensions = xg4
});
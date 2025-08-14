var Fh0 = E((Gh0) => {
    Object.defineProperty(Gh0, "__esModule", {
        value: !0
    });
    var Dh0 = RJ1();

    function wI9(A, B, Q = [B], Z = "npm") {
        let D = A._metadata || {};
        if (!D.sdk) D.sdk = {
            name: `sentry.javascript.${B}`,
            packages: Q.map((G) => ({
                name: `${Z}:@sentry/${G}`,
                version: Dh0.SDK_VERSION
            })),
            version: Dh0.SDK_VERSION
        };
        A._metadata = D
    }
    Gh0.applySdkMetadata = wI9
});
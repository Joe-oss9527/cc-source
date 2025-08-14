var K62 = E((X62) => {
    Object.defineProperty(X62, "__esModule", {
        value: !0
    });
    X62.resolveHttpAuthRuntimeConfig = X62.getHttpAuthExtensionConfiguration = void 0;
    var mH4 = (A) => {
        let {
            httpAuthSchemes: B,
            httpAuthSchemeProvider: Q,
            credentials: Z
        } = A;
        return {
            setHttpAuthScheme(D) {
                let G = B.findIndex((F) => F.schemeId === D.schemeId);
                if (G === -1) B.push(D);
                else B.splice(G, 1, D)
            },
            httpAuthSchemes() {
                return B
            },
            setHttpAuthSchemeProvider(D) {
                Q = D
            },
            httpAuthSchemeProvider() {
                return Q
            },
            setCredentials(D) {
                Z = D
            },
            credentials() {
                return Z
            }
        }
    };
    X62.getHttpAuthExtensionConfiguration = mH4;
    var dH4 = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    X62.resolveHttpAuthRuntimeConfig = dH4
});
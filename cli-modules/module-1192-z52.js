var z52 = E((C52) => {
    Object.defineProperty(C52, "__esModule", {
        value: !0
    });
    C52.resolveHttpAuthRuntimeConfig = C52.getHttpAuthExtensionConfiguration = void 0;
    var RU4 = (A) => {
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
    C52.getHttpAuthExtensionConfiguration = RU4;
    var OU4 = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    C52.resolveHttpAuthRuntimeConfig = OU4
});
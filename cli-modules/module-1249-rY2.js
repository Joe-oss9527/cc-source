var rY2 = E((aY2) => {
    Object.defineProperty(aY2, "__esModule", {
        value: !0
    });
    aY2.resolveHttpAuthRuntimeConfig = aY2.getHttpAuthExtensionConfiguration = void 0;
    var CS4 = (A) => {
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
    aY2.getHttpAuthExtensionConfiguration = CS4;
    var HS4 = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    aY2.resolveHttpAuthRuntimeConfig = HS4
});
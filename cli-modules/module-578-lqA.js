var lqA = E((dqA) => {
    Object.defineProperty(dqA, "__esModule", {
        value: !0
    });
    dqA.resolveHttpAuthRuntimeConfig = dqA.getHttpAuthExtensionConfiguration = void 0;
    var _$Q = (A) => {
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
    dqA.getHttpAuthExtensionConfiguration = _$Q;
    var x$Q = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    dqA.resolveHttpAuthRuntimeConfig = x$Q
});
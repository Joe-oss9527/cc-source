var Yz2 = E((Fz2) => {
    Object.defineProperty(Fz2, "__esModule", {
        value: !0
    });
    Fz2.resolveHttpAuthRuntimeConfig = Fz2.getHttpAuthExtensionConfiguration = void 0;
    var yg4 = (A) => {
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
    Fz2.getHttpAuthExtensionConfiguration = yg4;
    var kg4 = (A) => {
        return {
            httpAuthSchemes: A.httpAuthSchemes(),
            httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
            credentials: A.credentials()
        }
    };
    Fz2.resolveHttpAuthRuntimeConfig = kg4
});
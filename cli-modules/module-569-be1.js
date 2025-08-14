var be1 = E((BQ5, x$A) => {
    var {
        defineProperty: $E1,
        getOwnPropertyDescriptor: pUQ,
        getOwnPropertyNames: iUQ
    } = Object, nUQ = Object.prototype.hasOwnProperty, t4 = (A, B) => $E1(A, "name", {
        value: B,
        configurable: !0
    }), aUQ = (A, B) => {
        for (var Q in B) $E1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sUQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iUQ(B))
                if (!nUQ.call(A, D) && D !== Q) $E1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pUQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rUQ = (A) => sUQ($E1({}, "__esModule", {
        value: !0
    }), A), H$A = {};
    aUQ(H$A, {
        $Command: () => U$A.Command,
        AccessDeniedException: () => w$A,
        AuthorizationPendingException: () => $$A,
        CreateTokenCommand: () => k$A,
        CreateTokenRequestFilterSensitiveLog: () => q$A,
        CreateTokenResponseFilterSensitiveLog: () => N$A,
        ExpiredTokenException: () => L$A,
        InternalServerException: () => M$A,
        InvalidClientException: () => R$A,
        InvalidGrantException: () => O$A,
        InvalidRequestException: () => T$A,
        InvalidScopeException: () => P$A,
        SSOOIDC: () => _$A,
        SSOOIDCClient: () => E$A,
        SSOOIDCServiceException: () => sK,
        SlowDownException: () => S$A,
        UnauthorizedClientException: () => j$A,
        UnsupportedGrantTypeException: () => y$A,
        __Client: () => z$A.Client
    });
    x$A.exports = rUQ(H$A);
    var Y$A = r91(),
        oUQ = o91(),
        tUQ = t91(),
        W$A = yi(),
        eUQ = H4(),
        xe1 = CB(),
        AwQ = hG(),
        BwQ = P6(),
        J$A = h4(),
        z$A = KD(),
        X$A = Me1(),
        QwQ = t4((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        ZwQ = {
            UseFIPS: {
                type: "builtInParams",
                name: "useFipsEndpoint"
            },
            Endpoint: {
                type: "builtInParams",
                name: "endpoint"
            },
            Region: {
                type: "builtInParams",
                name: "region"
            },
            UseDualStack: {
                type: "builtInParams",
                name: "useDualstackEndpoint"
            }
        },
        DwQ = Q$A(),
        V$A = KQ1(),
        K$A = wE1(),
        C$A = KD(),
        GwQ = t4((A) => {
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
        }, "getHttpAuthExtensionConfiguration"),
        FwQ = t4((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        IwQ = t4((A, B) => {
            let Q = Object.assign(V$A.getAwsRegionExtensionConfiguration(A), C$A.getDefaultExtensionConfiguration(A), K$A.getHttpHandlerExtensionConfiguration(A), GwQ(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, V$A.resolveAwsRegionExtensionConfiguration(Q), C$A.resolveDefaultRuntimeConfig(Q), K$A.resolveHttpHandlerRuntimeConfig(Q), FwQ(Q))
        }, "resolveRuntimeExtensions"),
        E$A = class extends z$A.Client {
            static {
                t4(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = DwQ.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = QwQ(B),
                    Z = W$A.resolveUserAgentConfig(Q),
                    D = J$A.resolveRetryConfig(Z),
                    G = eUQ.resolveRegionConfig(D),
                    F = Y$A.resolveHostHeaderConfig(G),
                    I = BwQ.resolveEndpointConfig(F),
                    Y = X$A.resolveHttpAuthSchemeConfig(I),
                    W = IwQ(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(W$A.getUserAgentPlugin(this.config)), this.middlewareStack.use(J$A.getRetryPlugin(this.config)), this.middlewareStack.use(AwQ.getContentLengthPlugin(this.config)), this.middlewareStack.use(Y$A.getHostHeaderPlugin(this.config)), this.middlewareStack.use(oUQ.getLoggerPlugin(this.config)), this.middlewareStack.use(tUQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(xe1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: X$A.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: t4(async (J) => new xe1.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(xe1.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        YwQ = KD(),
        WwQ = P6(),
        JwQ = y3(),
        U$A = KD(),
        si = KD(),
        XwQ = KD(),
        sK = class A extends XwQ.ServiceException {
            static {
                t4(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        w$A = class A extends sK {
            static {
                t4(this, "AccessDeniedException")
            }
            name = "AccessDeniedException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "AccessDeniedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        $$A = class A extends sK {
            static {
                t4(this, "AuthorizationPendingException")
            }
            name = "AuthorizationPendingException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "AuthorizationPendingException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        q$A = t4((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: si.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: si.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: si.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        N$A = t4((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: si.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: si.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: si.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        L$A = class A extends sK {
            static {
                t4(this, "ExpiredTokenException")
            }
            name = "ExpiredTokenException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        M$A = class A extends sK {
            static {
                t4(this, "InternalServerException")
            }
            name = "InternalServerException";
            $fault = "server";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InternalServerException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        R$A = class A extends sK {
            static {
                t4(this, "InvalidClientException")
            }
            name = "InvalidClientException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidClientException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        O$A = class A extends sK {
            static {
                t4(this, "InvalidGrantException")
            }
            name = "InvalidGrantException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidGrantException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        T$A = class A extends sK {
            static {
                t4(this, "InvalidRequestException")
            }
            name = "InvalidRequestException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        P$A = class A extends sK {
            static {
                t4(this, "InvalidScopeException")
            }
            name = "InvalidScopeException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "InvalidScopeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        S$A = class A extends sK {
            static {
                t4(this, "SlowDownException")
            }
            name = "SlowDownException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "SlowDownException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        j$A = class A extends sK {
            static {
                t4(this, "UnauthorizedClientException")
            }
            name = "UnauthorizedClientException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "UnauthorizedClientException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        y$A = class A extends sK {
            static {
                t4(this, "UnsupportedGrantTypeException")
            }
            name = "UnsupportedGrantTypeException";
            $fault = "client";
            error;
            error_description;
            constructor(B) {
                super({
                    name: "UnsupportedGrantTypeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype), this.error = B.error, this.error_description = B.error_description
            }
        },
        ve1 = WI(),
        VwQ = CB(),
        $B = KD(),
        KwQ = t4(async (A, B) => {
            let Q = VwQ.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify($B.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: t4((G) => $B._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        CwQ = t4(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return HwQ(A, B);
            let Q = $B.map({
                    $metadata: Ez(A)
                }),
                Z = $B.expectNonNull($B.expectObject(await ve1.parseJsonBody(A.body, B)), "body"),
                D = $B.take(Z, {
                    accessToken: $B.expectString,
                    expiresIn: $B.expectInt32,
                    idToken: $B.expectString,
                    refreshToken: $B.expectString,
                    tokenType: $B.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        HwQ = t4(async (A, B) => {
            let Q = {
                    ...A,
                    body: await ve1.parseJsonErrorBody(A.body, B)
                },
                Z = ve1.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await EwQ(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await UwQ(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await wwQ(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await $wQ(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await qwQ(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await NwQ(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await LwQ(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await MwQ(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await RwQ(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await OwQ(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await TwQ(Q, B);
                default:
                    let D = Q.body;
                    return zwQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        zwQ = $B.withBaseException(sK),
        EwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new w$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        UwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new $$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        wwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new L$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        $wQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new M$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        qwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new R$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        NwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new O$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        LwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new T$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        MwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new P$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        RwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new S$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        OwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new j$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        TwQ = t4(async (A, B) => {
            let Q = $B.map({}),
                Z = A.body,
                D = $B.take(Z, {
                    error: $B.expectString,
                    error_description: $B.expectString
                });
            Object.assign(Q, D);
            let G = new y$A({
                $metadata: Ez(A),
                ...Q
            });
            return $B.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        Ez = t4((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        k$A = class extends U$A.Command.classBuilder().ep(ZwQ).m(function(A, B, Q, Z) {
            return [JwQ.getSerdePlugin(Q, this.serialize, this.deserialize), WwQ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(q$A, N$A).ser(KwQ).de(CwQ).build() {
            static {
                t4(this, "CreateTokenCommand")
            }
        },
        PwQ = {
            CreateTokenCommand: k$A
        },
        _$A = class extends E$A {
            static {
                t4(this, "SSOOIDC")
            }
        };
    YwQ.createAggregatedClient(PwQ, _$A)
});
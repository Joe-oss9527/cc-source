var Ar1 = E((GA5, ZDA) => {
    var {
        defineProperty: MH1,
        getOwnPropertyDescriptor: pBQ,
        getOwnPropertyNames: iBQ
    } = Object, nBQ = Object.prototype.hasOwnProperty, o4 = (A, B) => MH1(A, "name", {
        value: B,
        configurable: !0
    }), aBQ = (A, B) => {
        for (var Q in B) MH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, sBQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of iBQ(B))
                if (!nBQ.call(A, D) && D !== Q) MH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = pBQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, rBQ = (A) => sBQ(MH1({}, "__esModule", {
        value: !0
    }), A), hZA = {};
    aBQ(hZA, {
        $Command: () => mZA.Command,
        AccessDeniedException: () => dZA,
        AuthorizationPendingException: () => cZA,
        CreateTokenCommand: () => BDA,
        CreateTokenRequestFilterSensitiveLog: () => lZA,
        CreateTokenResponseFilterSensitiveLog: () => pZA,
        ExpiredTokenException: () => iZA,
        InternalServerException: () => nZA,
        InvalidClientException: () => aZA,
        InvalidGrantException: () => sZA,
        InvalidRequestException: () => rZA,
        InvalidScopeException: () => oZA,
        SSOOIDC: () => QDA,
        SSOOIDCClient: () => uZA,
        SSOOIDCServiceException: () => iK,
        SlowDownException: () => tZA,
        UnauthorizedClientException: () => eZA,
        UnsupportedGrantTypeException: () => ADA,
        __Client: () => gZA.Client
    });
    ZDA.exports = rBQ(hZA);
    var yZA = A91(),
        oBQ = B91(),
        tBQ = Q91(),
        kZA = sp(),
        eBQ = H4(),
        ts1 = CB(),
        A9Q = hG(),
        B9Q = P6(),
        _ZA = h4(),
        gZA = C6(),
        xZA = ns1(),
        Q9Q = o4((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        Z9Q = {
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
        D9Q = jZA(),
        vZA = k91(),
        bZA = VV(),
        fZA = C6(),
        G9Q = o4((A) => {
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
        F9Q = o4((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        I9Q = o4((A, B) => {
            let Q = Object.assign(vZA.getAwsRegionExtensionConfiguration(A), fZA.getDefaultExtensionConfiguration(A), bZA.getHttpHandlerExtensionConfiguration(A), G9Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, vZA.resolveAwsRegionExtensionConfiguration(Q), fZA.resolveDefaultRuntimeConfig(Q), bZA.resolveHttpHandlerRuntimeConfig(Q), F9Q(Q))
        }, "resolveRuntimeExtensions"),
        uZA = class extends gZA.Client {
            static {
                o4(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = D9Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = Q9Q(B),
                    Z = kZA.resolveUserAgentConfig(Q),
                    D = _ZA.resolveRetryConfig(Z),
                    G = eBQ.resolveRegionConfig(D),
                    F = yZA.resolveHostHeaderConfig(G),
                    I = B9Q.resolveEndpointConfig(F),
                    Y = xZA.resolveHttpAuthSchemeConfig(I),
                    W = I9Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(kZA.getUserAgentPlugin(this.config)), this.middlewareStack.use(_ZA.getRetryPlugin(this.config)), this.middlewareStack.use(A9Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(yZA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(oBQ.getLoggerPlugin(this.config)), this.middlewareStack.use(tBQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(ts1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: xZA.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: o4(async (J) => new ts1.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(ts1.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        Y9Q = C6(),
        W9Q = P6(),
        J9Q = y3(),
        mZA = C6(),
        Ii = C6(),
        X9Q = C6(),
        iK = class A extends X9Q.ServiceException {
            static {
                o4(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        dZA = class A extends iK {
            static {
                o4(this, "AccessDeniedException")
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
        cZA = class A extends iK {
            static {
                o4(this, "AuthorizationPendingException")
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
        lZA = o4((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: Ii.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Ii.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: Ii.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        pZA = o4((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: Ii.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Ii.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: Ii.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        iZA = class A extends iK {
            static {
                o4(this, "ExpiredTokenException")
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
        nZA = class A extends iK {
            static {
                o4(this, "InternalServerException")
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
        aZA = class A extends iK {
            static {
                o4(this, "InvalidClientException")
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
        sZA = class A extends iK {
            static {
                o4(this, "InvalidGrantException")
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
        rZA = class A extends iK {
            static {
                o4(this, "InvalidRequestException")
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
        oZA = class A extends iK {
            static {
                o4(this, "InvalidScopeException")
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
        tZA = class A extends iK {
            static {
                o4(this, "SlowDownException")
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
        eZA = class A extends iK {
            static {
                o4(this, "UnauthorizedClientException")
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
        ADA = class A extends iK {
            static {
                o4(this, "UnsupportedGrantTypeException")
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
        es1 = YI(),
        V9Q = CB(),
        UB = C6(),
        K9Q = o4(async (A, B) => {
            let Q = V9Q.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify(UB.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: o4((G) => UB._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        C9Q = o4(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return H9Q(A, B);
            let Q = UB.map({
                    $metadata: Yz(A)
                }),
                Z = UB.expectNonNull(UB.expectObject(await es1.parseJsonBody(A.body, B)), "body"),
                D = UB.take(Z, {
                    accessToken: UB.expectString,
                    expiresIn: UB.expectInt32,
                    idToken: UB.expectString,
                    refreshToken: UB.expectString,
                    tokenType: UB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        H9Q = o4(async (A, B) => {
            let Q = {
                    ...A,
                    body: await es1.parseJsonErrorBody(A.body, B)
                },
                Z = es1.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await E9Q(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await U9Q(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await w9Q(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await $9Q(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await q9Q(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await N9Q(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await L9Q(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await M9Q(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await R9Q(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await O9Q(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await T9Q(Q, B);
                default:
                    let D = Q.body;
                    return z9Q({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        z9Q = UB.withBaseException(iK),
        E9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new dZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        U9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new cZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        w9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new iZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        $9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new nZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        q9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new aZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        N9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new sZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        L9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new rZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        M9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new oZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        R9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new tZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        O9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new eZA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        T9Q = o4(async (A, B) => {
            let Q = UB.map({}),
                Z = A.body,
                D = UB.take(Z, {
                    error: UB.expectString,
                    error_description: UB.expectString
                });
            Object.assign(Q, D);
            let G = new ADA({
                $metadata: Yz(A),
                ...Q
            });
            return UB.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        Yz = o4((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        BDA = class extends mZA.Command.classBuilder().ep(Z9Q).m(function(A, B, Q, Z) {
            return [J9Q.getSerdePlugin(Q, this.serialize, this.deserialize), W9Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(lZA, pZA).ser(K9Q).de(C9Q).build() {
            static {
                o4(this, "CreateTokenCommand")
            }
        },
        P9Q = {
            CreateTokenCommand: BDA
        },
        QDA = class extends uZA {
            static {
                o4(this, "SSOOIDC")
            }
        };
    Y9Q.createAggregatedClient(P9Q, QDA)
});
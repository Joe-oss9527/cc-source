var F70 = E((Gw5, mI2) => {
    var {
        defineProperty: dL1,
        getOwnPropertyDescriptor: LT4,
        getOwnPropertyNames: MT4
    } = Object, RT4 = Object.prototype.hasOwnProperty, B6 = (A, B) => dL1(A, "name", {
        value: B,
        configurable: !0
    }), OT4 = (A, B) => {
        for (var Q in B) dL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TT4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MT4(B))
                if (!RT4.call(A, D) && D !== Q) dL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LT4(B, D)) || Z.enumerable
                })
        }
        return A
    }, PT4 = (A) => TT4(dL1({}, "__esModule", {
        value: !0
    }), A), NI2 = {};
    OT4(NI2, {
        $Command: () => RI2.Command,
        AccessDeniedException: () => OI2,
        AuthorizationPendingException: () => TI2,
        CreateTokenCommand: () => gI2,
        CreateTokenRequestFilterSensitiveLog: () => PI2,
        CreateTokenResponseFilterSensitiveLog: () => SI2,
        ExpiredTokenException: () => jI2,
        InternalServerException: () => yI2,
        InvalidClientException: () => kI2,
        InvalidGrantException: () => _I2,
        InvalidRequestException: () => xI2,
        InvalidScopeException: () => vI2,
        SSOOIDC: () => uI2,
        SSOOIDCClient: () => MI2,
        SSOOIDCServiceException: () => NC,
        SlowDownException: () => bI2,
        UnauthorizedClientException: () => fI2,
        UnsupportedGrantTypeException: () => hI2,
        __Client: () => LI2.Client
    });
    mI2.exports = PT4(NI2);
    var HI2 = T81(),
        ST4 = P81(),
        jT4 = S81(),
        zI2 = yr(),
        yT4 = H4(),
        D70 = CB(),
        kT4 = hG(),
        _T4 = P6(),
        EI2 = h4(),
        LI2 = E6(),
        UI2 = e30(),
        xT4 = B6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        vT4 = {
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
        bT4 = CI2(),
        wI2 = f81(),
        $I2 = xV(),
        qI2 = E6(),
        fT4 = B6((A) => {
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
        hT4 = B6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        gT4 = B6((A, B) => {
            let Q = Object.assign(wI2.getAwsRegionExtensionConfiguration(A), qI2.getDefaultExtensionConfiguration(A), $I2.getHttpHandlerExtensionConfiguration(A), fT4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, wI2.resolveAwsRegionExtensionConfiguration(Q), qI2.resolveDefaultRuntimeConfig(Q), $I2.resolveHttpHandlerRuntimeConfig(Q), hT4(Q))
        }, "resolveRuntimeExtensions"),
        MI2 = class extends LI2.Client {
            static {
                B6(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = bT4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = xT4(B),
                    Z = zI2.resolveUserAgentConfig(Q),
                    D = EI2.resolveRetryConfig(Z),
                    G = yT4.resolveRegionConfig(D),
                    F = HI2.resolveHostHeaderConfig(G),
                    I = _T4.resolveEndpointConfig(F),
                    Y = UI2.resolveHttpAuthSchemeConfig(I),
                    W = gT4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(zI2.getUserAgentPlugin(this.config)), this.middlewareStack.use(EI2.getRetryPlugin(this.config)), this.middlewareStack.use(kT4.getContentLengthPlugin(this.config)), this.middlewareStack.use(HI2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(ST4.getLoggerPlugin(this.config)), this.middlewareStack.use(jT4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(D70.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: UI2.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: B6(async (J) => new D70.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(D70.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        uT4 = E6(),
        mT4 = P6(),
        dT4 = y3(),
        RI2 = E6(),
        gr = E6(),
        cT4 = E6(),
        NC = class A extends cT4.ServiceException {
            static {
                B6(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        OI2 = class A extends NC {
            static {
                B6(this, "AccessDeniedException")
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
        TI2 = class A extends NC {
            static {
                B6(this, "AuthorizationPendingException")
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
        PI2 = B6((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: gr.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: gr.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: gr.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        SI2 = B6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: gr.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: gr.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: gr.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        jI2 = class A extends NC {
            static {
                B6(this, "ExpiredTokenException")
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
        yI2 = class A extends NC {
            static {
                B6(this, "InternalServerException")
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
        kI2 = class A extends NC {
            static {
                B6(this, "InvalidClientException")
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
        _I2 = class A extends NC {
            static {
                B6(this, "InvalidGrantException")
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
        xI2 = class A extends NC {
            static {
                B6(this, "InvalidRequestException")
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
        vI2 = class A extends NC {
            static {
                B6(this, "InvalidScopeException")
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
        bI2 = class A extends NC {
            static {
                B6(this, "SlowDownException")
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
        fI2 = class A extends NC {
            static {
                B6(this, "UnauthorizedClientException")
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
        hI2 = class A extends NC {
            static {
                B6(this, "UnsupportedGrantTypeException")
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
        G70 = UI(),
        lT4 = CB(),
        NB = E6(),
        pT4 = B6(async (A, B) => {
            let Q = lT4.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify(NB.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: B6((G) => NB._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        iT4 = B6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return nT4(A, B);
            let Q = NB.map({
                    $metadata: QE(A)
                }),
                Z = NB.expectNonNull(NB.expectObject(await G70.parseJsonBody(A.body, B)), "body"),
                D = NB.take(Z, {
                    accessToken: NB.expectString,
                    expiresIn: NB.expectInt32,
                    idToken: NB.expectString,
                    refreshToken: NB.expectString,
                    tokenType: NB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        nT4 = B6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await G70.parseJsonErrorBody(A.body, B)
                },
                Z = G70.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await sT4(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await rT4(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await oT4(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await tT4(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await eT4(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await AP4(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await BP4(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await QP4(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await ZP4(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await DP4(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await GP4(Q, B);
                default:
                    let D = Q.body;
                    return aT4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        aT4 = NB.withBaseException(NC),
        sT4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new OI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        rT4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new TI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        oT4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new jI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        tT4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new yI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        eT4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new kI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        AP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new _I2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        BP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new xI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        QP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new vI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        ZP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new bI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        DP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new fI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        GP4 = B6(async (A, B) => {
            let Q = NB.map({}),
                Z = A.body,
                D = NB.take(Z, {
                    error: NB.expectString,
                    error_description: NB.expectString
                });
            Object.assign(Q, D);
            let G = new hI2({
                $metadata: QE(A),
                ...Q
            });
            return NB.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        QE = B6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        gI2 = class extends RI2.Command.classBuilder().ep(vT4).m(function(A, B, Q, Z) {
            return [dT4.getSerdePlugin(Q, this.serialize, this.deserialize), mT4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(PI2, SI2).ser(pT4).de(iT4).build() {
            static {
                B6(this, "CreateTokenCommand")
            }
        },
        FP4 = {
            CreateTokenCommand: gI2
        },
        uI2 = class extends MI2 {
            static {
                B6(this, "SSOOIDC")
            }
        };
    uT4.createAggregatedClient(FP4, uI2)
});
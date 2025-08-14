var IG0 = E((sq5, Ew2) => {
    var {
        defineProperty: QR1,
        getOwnPropertyDescriptor: md4,
        getOwnPropertyNames: dd4
    } = Object, cd4 = Object.prototype.hasOwnProperty, Q6 = (A, B) => QR1(A, "name", {
        value: B,
        configurable: !0
    }), ld4 = (A, B) => {
        for (var Q in B) QR1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pd4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dd4(B))
                if (!cd4.call(A, D) && D !== Q) QR1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = md4(B, D)) || Z.enumerable
                })
        }
        return A
    }, id4 = (A) => pd4(QR1({}, "__esModule", {
        value: !0
    }), A), tU2 = {};
    ld4(tU2, {
        $Command: () => Bw2.Command,
        AccessDeniedException: () => Qw2,
        AuthorizationPendingException: () => Zw2,
        CreateTokenCommand: () => Hw2,
        CreateTokenRequestFilterSensitiveLog: () => Dw2,
        CreateTokenResponseFilterSensitiveLog: () => Gw2,
        ExpiredTokenException: () => Fw2,
        InternalServerException: () => Iw2,
        InvalidClientException: () => Yw2,
        InvalidGrantException: () => Ww2,
        InvalidRequestException: () => Jw2,
        InvalidScopeException: () => Xw2,
        SSOOIDC: () => zw2,
        SSOOIDCClient: () => Aw2,
        SSOOIDCServiceException: () => SC,
        SlowDownException: () => Vw2,
        UnauthorizedClientException: () => Kw2,
        UnsupportedGrantTypeException: () => Cw2,
        __Client: () => eU2.Client
    });
    Ew2.exports = id4(tU2);
    var pU2 = CM1(),
        nd4 = zM1(),
        ad4 = wM1(),
        iU2 = D51(),
        sd4 = H4(),
        GG0 = CB(),
        rd4 = hG(),
        od4 = P6(),
        nU2 = h4(),
        eU2 = M8(),
        aU2 = BG0(),
        td4 = Q6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        ed4 = {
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
        Ac4 = lU2(),
        sU2 = mM1(),
        rU2 = TC(),
        oU2 = M8(),
        Bc4 = Q6((A) => {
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
        Qc4 = Q6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        Zc4 = Q6((A, B) => {
            let Q = Object.assign(sU2.getAwsRegionExtensionConfiguration(A), oU2.getDefaultExtensionConfiguration(A), rU2.getHttpHandlerExtensionConfiguration(A), Bc4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, sU2.resolveAwsRegionExtensionConfiguration(Q), oU2.resolveDefaultRuntimeConfig(Q), rU2.resolveHttpHandlerRuntimeConfig(Q), Qc4(Q))
        }, "resolveRuntimeExtensions"),
        Aw2 = class extends eU2.Client {
            static {
                Q6(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = Ac4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = td4(B),
                    Z = iU2.resolveUserAgentConfig(Q),
                    D = nU2.resolveRetryConfig(Z),
                    G = sd4.resolveRegionConfig(D),
                    F = pU2.resolveHostHeaderConfig(G),
                    I = od4.resolveEndpointConfig(F),
                    Y = aU2.resolveHttpAuthSchemeConfig(I),
                    W = Zc4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(iU2.getUserAgentPlugin(this.config)), this.middlewareStack.use(nU2.getRetryPlugin(this.config)), this.middlewareStack.use(rd4.getContentLengthPlugin(this.config)), this.middlewareStack.use(pU2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(nd4.getLoggerPlugin(this.config)), this.middlewareStack.use(ad4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(GG0.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: aU2.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: Q6(async (J) => new GG0.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(GG0.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        Dc4 = M8(),
        Gc4 = P6(),
        Fc4 = y3(),
        Bw2 = M8(),
        wo = M8(),
        Ic4 = M8(),
        SC = class A extends Ic4.ServiceException {
            static {
                Q6(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Qw2 = class A extends SC {
            static {
                Q6(this, "AccessDeniedException")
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
        Zw2 = class A extends SC {
            static {
                Q6(this, "AuthorizationPendingException")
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
        Dw2 = Q6((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: wo.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: wo.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: wo.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        Gw2 = Q6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: wo.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: wo.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: wo.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        Fw2 = class A extends SC {
            static {
                Q6(this, "ExpiredTokenException")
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
        Iw2 = class A extends SC {
            static {
                Q6(this, "InternalServerException")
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
        Yw2 = class A extends SC {
            static {
                Q6(this, "InvalidClientException")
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
        Ww2 = class A extends SC {
            static {
                Q6(this, "InvalidGrantException")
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
        Jw2 = class A extends SC {
            static {
                Q6(this, "InvalidRequestException")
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
        Xw2 = class A extends SC {
            static {
                Q6(this, "InvalidScopeException")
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
        Vw2 = class A extends SC {
            static {
                Q6(this, "SlowDownException")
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
        Kw2 = class A extends SC {
            static {
                Q6(this, "UnauthorizedClientException")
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
        Cw2 = class A extends SC {
            static {
                Q6(this, "UnsupportedGrantTypeException")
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
        FG0 = vV(),
        Yc4 = CB(),
        LB = M8(),
        Wc4 = Q6(async (A, B) => {
            let Q = Yc4.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify(LB.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: Q6((G) => LB._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        Jc4 = Q6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return Xc4(A, B);
            let Q = LB.map({
                    $metadata: JE(A)
                }),
                Z = LB.expectNonNull(LB.expectObject(await FG0.parseJsonBody(A.body, B)), "body"),
                D = LB.take(Z, {
                    accessToken: LB.expectString,
                    expiresIn: LB.expectInt32,
                    idToken: LB.expectString,
                    refreshToken: LB.expectString,
                    tokenType: LB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        Xc4 = Q6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await FG0.parseJsonErrorBody(A.body, B)
                },
                Z = FG0.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await Kc4(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await Cc4(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await Hc4(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await zc4(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await Ec4(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await Uc4(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await wc4(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await $c4(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await qc4(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await Nc4(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await Lc4(Q, B);
                default:
                    let D = Q.body;
                    return Vc4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        Vc4 = LB.withBaseException(SC),
        Kc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Qw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        Cc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Zw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        Hc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Fw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        zc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Iw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        Ec4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Yw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        Uc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Ww2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        wc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Jw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        $c4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Xw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        qc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Vw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        Nc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Kw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        Lc4 = Q6(async (A, B) => {
            let Q = LB.map({}),
                Z = A.body,
                D = LB.take(Z, {
                    error: LB.expectString,
                    error_description: LB.expectString
                });
            Object.assign(Q, D);
            let G = new Cw2({
                $metadata: JE(A),
                ...Q
            });
            return LB.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        JE = Q6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        Hw2 = class extends Bw2.Command.classBuilder().ep(ed4).m(function(A, B, Q, Z) {
            return [Fc4.getSerdePlugin(Q, this.serialize, this.deserialize), Gc4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(Dw2, Gw2).ser(Wc4).de(Jc4).build() {
            static {
                Q6(this, "CreateTokenCommand")
            }
        },
        Mc4 = {
            CreateTokenCommand: Hw2
        },
        zw2 = class extends Aw2 {
            static {
                Q6(this, "SSOOIDC")
            }
        };
    Dc4.createAggregatedClient(Mc4, zw2)
});
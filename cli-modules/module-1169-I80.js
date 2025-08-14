var I80 = E((cz5, D42) => {
    var {
        defineProperty: bN1,
        getOwnPropertyDescriptor: rK4,
        getOwnPropertyNames: oK4
    } = Object, tK4 = Object.prototype.hasOwnProperty, A6 = (A, B) => bN1(A, "name", {
        value: B,
        configurable: !0
    }), eK4 = (A, B) => {
        for (var Q in B) bN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, AC4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of oK4(B))
                if (!tK4.call(A, D) && D !== Q) bN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = rK4(B, D)) || Z.enumerable
                })
        }
        return A
    }, BC4 = (A) => AC4(bN1({}, "__esModule", {
        value: !0
    }), A), gQ2 = {};
    eK4(gQ2, {
        $Command: () => dQ2.Command,
        AccessDeniedException: () => cQ2,
        AuthorizationPendingException: () => lQ2,
        CreateTokenCommand: () => Q42,
        CreateTokenRequestFilterSensitiveLog: () => pQ2,
        CreateTokenResponseFilterSensitiveLog: () => iQ2,
        ExpiredTokenException: () => nQ2,
        InternalServerException: () => aQ2,
        InvalidClientException: () => sQ2,
        InvalidGrantException: () => rQ2,
        InvalidRequestException: () => oQ2,
        InvalidScopeException: () => tQ2,
        SSOOIDC: () => Z42,
        SSOOIDCClient: () => mQ2,
        SSOOIDCServiceException: () => UC,
        SlowDownException: () => eQ2,
        UnauthorizedClientException: () => A42,
        UnsupportedGrantTypeException: () => B42,
        __Client: () => uQ2.Client
    });
    D42.exports = BC4(gQ2);
    var kQ2 = D81(),
        QC4 = G81(),
        ZC4 = F81(),
        _Q2 = ss(),
        DC4 = H4(),
        G80 = CB(),
        GC4 = hG(),
        FC4 = P6(),
        xQ2 = h4(),
        uQ2 = m4(),
        vQ2 = A80(),
        IC4 = A6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "sso-oauth"
            })
        }, "resolveClientEndpointParameters"),
        YC4 = {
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
        WC4 = yQ2(),
        bQ2 = H81(),
        fQ2 = tJ(),
        hQ2 = m4(),
        JC4 = A6((A) => {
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
        XC4 = A6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        VC4 = A6((A, B) => {
            let Q = Object.assign(bQ2.getAwsRegionExtensionConfiguration(A), hQ2.getDefaultExtensionConfiguration(A), fQ2.getHttpHandlerExtensionConfiguration(A), JC4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, bQ2.resolveAwsRegionExtensionConfiguration(Q), hQ2.resolveDefaultRuntimeConfig(Q), fQ2.resolveHttpHandlerRuntimeConfig(Q), XC4(Q))
        }, "resolveRuntimeExtensions"),
        mQ2 = class extends uQ2.Client {
            static {
                A6(this, "SSOOIDCClient")
            }
            config;
            constructor(...[A]) {
                let B = WC4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = IC4(B),
                    Z = _Q2.resolveUserAgentConfig(Q),
                    D = xQ2.resolveRetryConfig(Z),
                    G = DC4.resolveRegionConfig(D),
                    F = kQ2.resolveHostHeaderConfig(G),
                    I = FC4.resolveEndpointConfig(F),
                    Y = vQ2.resolveHttpAuthSchemeConfig(I),
                    W = VC4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(_Q2.getUserAgentPlugin(this.config)), this.middlewareStack.use(xQ2.getRetryPlugin(this.config)), this.middlewareStack.use(GC4.getContentLengthPlugin(this.config)), this.middlewareStack.use(kQ2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(QC4.getLoggerPlugin(this.config)), this.middlewareStack.use(ZC4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(G80.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: vQ2.defaultSSOOIDCHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: A6(async (J) => new G80.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(G80.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        KC4 = m4(),
        CC4 = P6(),
        HC4 = y3(),
        dQ2 = m4(),
        Zr = m4(),
        zC4 = m4(),
        UC = class A extends zC4.ServiceException {
            static {
                A6(this, "SSOOIDCServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        cQ2 = class A extends UC {
            static {
                A6(this, "AccessDeniedException")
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
        lQ2 = class A extends UC {
            static {
                A6(this, "AuthorizationPendingException")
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
        pQ2 = A6((A) => ({
            ...A,
            ...A.clientSecret && {
                clientSecret: Zr.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Zr.SENSITIVE_STRING
            },
            ...A.codeVerifier && {
                codeVerifier: Zr.SENSITIVE_STRING
            }
        }), "CreateTokenRequestFilterSensitiveLog"),
        iQ2 = A6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: Zr.SENSITIVE_STRING
            },
            ...A.refreshToken && {
                refreshToken: Zr.SENSITIVE_STRING
            },
            ...A.idToken && {
                idToken: Zr.SENSITIVE_STRING
            }
        }), "CreateTokenResponseFilterSensitiveLog"),
        nQ2 = class A extends UC {
            static {
                A6(this, "ExpiredTokenException")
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
        aQ2 = class A extends UC {
            static {
                A6(this, "InternalServerException")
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
        sQ2 = class A extends UC {
            static {
                A6(this, "InvalidClientException")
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
        rQ2 = class A extends UC {
            static {
                A6(this, "InvalidGrantException")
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
        oQ2 = class A extends UC {
            static {
                A6(this, "InvalidRequestException")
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
        tQ2 = class A extends UC {
            static {
                A6(this, "InvalidScopeException")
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
        eQ2 = class A extends UC {
            static {
                A6(this, "SlowDownException")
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
        A42 = class A extends UC {
            static {
                A6(this, "UnauthorizedClientException")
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
        B42 = class A extends UC {
            static {
                A6(this, "UnsupportedGrantTypeException")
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
        F80 = HI(),
        EC4 = CB(),
        qB = m4(),
        UC4 = A6(async (A, B) => {
            let Q = EC4.requestBuilder(A, B),
                Z = {
                    "content-type": "application/json"
                };
            Q.bp("/token");
            let D;
            return D = JSON.stringify(qB.take(A, {
                clientId: [],
                clientSecret: [],
                code: [],
                codeVerifier: [],
                deviceCode: [],
                grantType: [],
                redirectUri: [],
                refreshToken: [],
                scope: A6((G) => qB._json(G), "scope")
            })), Q.m("POST").h(Z).b(D), Q.build()
        }, "se_CreateTokenCommand"),
        wC4 = A6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $C4(A, B);
            let Q = qB.map({
                    $metadata: iz(A)
                }),
                Z = qB.expectNonNull(qB.expectObject(await F80.parseJsonBody(A.body, B)), "body"),
                D = qB.take(Z, {
                    accessToken: qB.expectString,
                    expiresIn: qB.expectInt32,
                    idToken: qB.expectString,
                    refreshToken: qB.expectString,
                    tokenType: qB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_CreateTokenCommand"),
        $C4 = A6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await F80.parseJsonErrorBody(A.body, B)
                },
                Z = F80.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "AccessDeniedException":
                case "com.amazonaws.ssooidc#AccessDeniedException":
                    throw await NC4(Q, B);
                case "AuthorizationPendingException":
                case "com.amazonaws.ssooidc#AuthorizationPendingException":
                    throw await LC4(Q, B);
                case "ExpiredTokenException":
                case "com.amazonaws.ssooidc#ExpiredTokenException":
                    throw await MC4(Q, B);
                case "InternalServerException":
                case "com.amazonaws.ssooidc#InternalServerException":
                    throw await RC4(Q, B);
                case "InvalidClientException":
                case "com.amazonaws.ssooidc#InvalidClientException":
                    throw await OC4(Q, B);
                case "InvalidGrantException":
                case "com.amazonaws.ssooidc#InvalidGrantException":
                    throw await TC4(Q, B);
                case "InvalidRequestException":
                case "com.amazonaws.ssooidc#InvalidRequestException":
                    throw await PC4(Q, B);
                case "InvalidScopeException":
                case "com.amazonaws.ssooidc#InvalidScopeException":
                    throw await SC4(Q, B);
                case "SlowDownException":
                case "com.amazonaws.ssooidc#SlowDownException":
                    throw await jC4(Q, B);
                case "UnauthorizedClientException":
                case "com.amazonaws.ssooidc#UnauthorizedClientException":
                    throw await yC4(Q, B);
                case "UnsupportedGrantTypeException":
                case "com.amazonaws.ssooidc#UnsupportedGrantTypeException":
                    throw await kC4(Q, B);
                default:
                    let D = Q.body;
                    return qC4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        qC4 = qB.withBaseException(UC),
        NC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new cQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_AccessDeniedExceptionRes"),
        LC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new lQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_AuthorizationPendingExceptionRes"),
        MC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new nQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_ExpiredTokenExceptionRes"),
        RC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new aQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_InternalServerExceptionRes"),
        OC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new sQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_InvalidClientExceptionRes"),
        TC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new rQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_InvalidGrantExceptionRes"),
        PC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new oQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        SC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new tQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_InvalidScopeExceptionRes"),
        jC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new eQ2({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_SlowDownExceptionRes"),
        yC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new A42({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedClientExceptionRes"),
        kC4 = A6(async (A, B) => {
            let Q = qB.map({}),
                Z = A.body,
                D = qB.take(Z, {
                    error: qB.expectString,
                    error_description: qB.expectString
                });
            Object.assign(Q, D);
            let G = new B42({
                $metadata: iz(A),
                ...Q
            });
            return qB.decorateServiceException(G, A.body)
        }, "de_UnsupportedGrantTypeExceptionRes"),
        iz = A6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        Q42 = class extends dQ2.Command.classBuilder().ep(YC4).m(function(A, B, Q, Z) {
            return [HC4.getSerdePlugin(Q, this.serialize, this.deserialize), CC4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSSOOIDCService", "CreateToken", {}).n("SSOOIDCClient", "CreateTokenCommand").f(pQ2, iQ2).ser(UC4).de(wC4).build() {
            static {
                A6(this, "CreateTokenCommand")
            }
        },
        _C4 = {
            CreateTokenCommand: Q42
        },
        Z42 = class extends mQ2 {
            static {
                A6(this, "SSOOIDC")
            }
        };
    KC4.createAggregatedClient(_C4, Z42)
});
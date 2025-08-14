var r7A = E((i05, s7A) => {
    var {
        defineProperty: zH1,
        getOwnPropertyDescriptor: v2Q,
        getOwnPropertyNames: b2Q
    } = Object, f2Q = Object.prototype.hasOwnProperty, S6 = (A, B) => zH1(A, "name", {
        value: B,
        configurable: !0
    }), h2Q = (A, B) => {
        for (var Q in B) zH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, g2Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of b2Q(B))
                if (!f2Q.call(A, D) && D !== Q) zH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = v2Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, u2Q = (A) => g2Q(zH1({}, "__esModule", {
        value: !0
    }), A), S7A = {};
    h2Q(S7A, {
        GetRoleCredentialsCommand: () => i7A,
        GetRoleCredentialsRequestFilterSensitiveLog: () => x7A,
        GetRoleCredentialsResponseFilterSensitiveLog: () => b7A,
        InvalidRequestException: () => j7A,
        ListAccountRolesCommand: () => ls1,
        ListAccountRolesRequestFilterSensitiveLog: () => f7A,
        ListAccountsCommand: () => ps1,
        ListAccountsRequestFilterSensitiveLog: () => h7A,
        LogoutCommand: () => n7A,
        LogoutRequestFilterSensitiveLog: () => g7A,
        ResourceNotFoundException: () => y7A,
        RoleCredentialsFilterSensitiveLog: () => v7A,
        SSO: () => a7A,
        SSOClient: () => UH1,
        SSOServiceException: () => Zi,
        TooManyRequestsException: () => k7A,
        UnauthorizedException: () => _7A,
        __Client: () => TB.Client,
        paginateListAccountRoles: () => VBQ,
        paginateListAccounts: () => KBQ
    });
    s7A.exports = u2Q(S7A);
    var L7A = A91(),
        m2Q = B91(),
        d2Q = Q91(),
        M7A = sp(),
        c2Q = H4(),
        xO = CB(),
        l2Q = hG(),
        x91 = P6(),
        R7A = h4(),
        O7A = bs1(),
        p2Q = S6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        EH1 = {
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
        i2Q = z7A(),
        T7A = k91(),
        P7A = VV(),
        TB = C6(),
        n2Q = S6((A) => {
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
        a2Q = S6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        s2Q = S6((A, B) => {
            let Q = Object.assign(T7A.getAwsRegionExtensionConfiguration(A), TB.getDefaultExtensionConfiguration(A), P7A.getHttpHandlerExtensionConfiguration(A), n2Q(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, T7A.resolveAwsRegionExtensionConfiguration(Q), TB.resolveDefaultRuntimeConfig(Q), P7A.resolveHttpHandlerRuntimeConfig(Q), a2Q(Q))
        }, "resolveRuntimeExtensions"),
        UH1 = class extends TB.Client {
            static {
                S6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = i2Q.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = p2Q(B),
                    Z = M7A.resolveUserAgentConfig(Q),
                    D = R7A.resolveRetryConfig(Z),
                    G = c2Q.resolveRegionConfig(D),
                    F = L7A.resolveHostHeaderConfig(G),
                    I = x91.resolveEndpointConfig(F),
                    Y = O7A.resolveHttpAuthSchemeConfig(I),
                    W = s2Q(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(M7A.getUserAgentPlugin(this.config)), this.middlewareStack.use(R7A.getRetryPlugin(this.config)), this.middlewareStack.use(l2Q.getContentLengthPlugin(this.config)), this.middlewareStack.use(L7A.getHostHeaderPlugin(this.config)), this.middlewareStack.use(m2Q.getLoggerPlugin(this.config)), this.middlewareStack.use(d2Q.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(xO.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: O7A.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: S6(async (J) => new xO.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(xO.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        wH1 = y3(),
        Zi = class A extends TB.ServiceException {
            static {
                S6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        j7A = class A extends Zi {
            static {
                S6(this, "InvalidRequestException")
            }
            name = "InvalidRequestException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidRequestException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        y7A = class A extends Zi {
            static {
                S6(this, "ResourceNotFoundException")
            }
            name = "ResourceNotFoundException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceNotFoundException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        k7A = class A extends Zi {
            static {
                S6(this, "TooManyRequestsException")
            }
            name = "TooManyRequestsException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "TooManyRequestsException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _7A = class A extends Zi {
            static {
                S6(this, "UnauthorizedException")
            }
            name = "UnauthorizedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "UnauthorizedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        x7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        v7A = S6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: TB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: TB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        b7A = S6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: v7A(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        f7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        h7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        g7A = S6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: TB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        _91 = YI(),
        r2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/federation/credentials");
            let D = TB.map({
                    [JBQ]: [, TB.expectNonNull(A[WBQ], "roleName")],
                    [m7A]: [, TB.expectNonNull(A[u7A], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        o2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/assignment/roles");
            let D = TB.map({
                    [p7A]: [, A[l7A]],
                    [c7A]: [() => A.maxResults !== void 0, () => A[d7A].toString()],
                    [m7A]: [, TB.expectNonNull(A[u7A], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        t2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/assignment/accounts");
            let D = TB.map({
                    [p7A]: [, A[l7A]],
                    [c7A]: [() => A.maxResults !== void 0, () => A[d7A].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        e2Q = S6(async (A, B) => {
            let Q = xO.requestBuilder(A, B),
                Z = TB.map({}, TB.isSerializableHeaderValue, {
                    [NH1]: A[qH1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        ABQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    roleCredentials: TB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        BBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    nextToken: TB.expectString,
                    roleList: TB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        QBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                    $metadata: Sy(A)
                }),
                Z = TB.expectNonNull(TB.expectObject(await _91.parseJsonBody(A.body, B)), "body"),
                D = TB.take(Z, {
                    accountList: TB._json,
                    nextToken: TB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        ZBQ = S6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return $H1(A, B);
            let Q = TB.map({
                $metadata: Sy(A)
            });
            return await TB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        $H1 = S6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await _91.parseJsonErrorBody(A.body, B)
                },
                Z = _91.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await GBQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await FBQ(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await IBQ(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await YBQ(Q, B);
                default:
                    let D = Q.body;
                    return DBQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        DBQ = TB.withBaseException(Zi),
        GBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new j7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        FBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new y7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        IBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new k7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        YBQ = S6(async (A, B) => {
            let Q = TB.map({}),
                Z = A.body,
                D = TB.take(Z, {
                    message: TB.expectString
                });
            Object.assign(Q, D);
            let G = new _7A({
                $metadata: Sy(A),
                ...Q
            });
            return TB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        Sy = S6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        u7A = "accountId",
        qH1 = "accessToken",
        m7A = "account_id",
        d7A = "maxResults",
        c7A = "max_result",
        l7A = "nextToken",
        p7A = "next_token",
        WBQ = "roleName",
        JBQ = "role_name",
        NH1 = "x-amz-sso_bearer_token",
        i7A = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(x7A, b7A).ser(r2Q).de(ABQ).build() {
            static {
                S6(this, "GetRoleCredentialsCommand")
            }
        },
        ls1 = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(f7A, void 0).ser(o2Q).de(BBQ).build() {
            static {
                S6(this, "ListAccountRolesCommand")
            }
        },
        ps1 = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(h7A, void 0).ser(t2Q).de(QBQ).build() {
            static {
                S6(this, "ListAccountsCommand")
            }
        },
        n7A = class extends TB.Command.classBuilder().ep(EH1).m(function(A, B, Q, Z) {
            return [wH1.getSerdePlugin(Q, this.serialize, this.deserialize), x91.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(g7A, void 0).ser(e2Q).de(ZBQ).build() {
            static {
                S6(this, "LogoutCommand")
            }
        },
        XBQ = {
            GetRoleCredentialsCommand: i7A,
            ListAccountRolesCommand: ls1,
            ListAccountsCommand: ps1,
            LogoutCommand: n7A
        },
        a7A = class extends UH1 {
            static {
                S6(this, "SSO")
            }
        };
    TB.createAggregatedClient(XBQ, a7A);
    var VBQ = xO.createPaginator(UH1, ls1, "nextToken", "nextToken", "maxResults"),
        KBQ = xO.createPaginator(UH1, ps1, "nextToken", "nextToken", "maxResults")
});
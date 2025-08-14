var o92 = E((jz5, r92) => {
    var {
        defineProperty: PN1,
        getOwnPropertyDescriptor: uV4,
        getOwnPropertyNames: mV4
    } = Object, dV4 = Object.prototype.hasOwnProperty, _6 = (A, B) => PN1(A, "name", {
        value: B,
        configurable: !0
    }), cV4 = (A, B) => {
        for (var Q in B) PN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lV4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of mV4(B))
                if (!dV4.call(A, D) && D !== Q) PN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = uV4(B, D)) || Z.enumerable
                })
        }
        return A
    }, pV4 = (A) => lV4(PN1({}, "__esModule", {
        value: !0
    }), A), j92 = {};
    cV4(j92, {
        GetRoleCredentialsCommand: () => n92,
        GetRoleCredentialsRequestFilterSensitiveLog: () => v92,
        GetRoleCredentialsResponseFilterSensitiveLog: () => f92,
        InvalidRequestException: () => y92,
        ListAccountRolesCommand: () => o60,
        ListAccountRolesRequestFilterSensitiveLog: () => h92,
        ListAccountsCommand: () => t60,
        ListAccountsRequestFilterSensitiveLog: () => g92,
        LogoutCommand: () => a92,
        LogoutRequestFilterSensitiveLog: () => u92,
        ResourceNotFoundException: () => k92,
        RoleCredentialsFilterSensitiveLog: () => b92,
        SSO: () => s92,
        SSOClient: () => jN1,
        SSOServiceException: () => es,
        TooManyRequestsException: () => _92,
        UnauthorizedException: () => x92,
        __Client: () => _B.Client,
        paginateListAccountRoles: () => EK4,
        paginateListAccounts: () => UK4
    });
    r92.exports = pV4(j92);
    var M92 = D81(),
        iV4 = G81(),
        nV4 = F81(),
        R92 = ss(),
        aV4 = H4(),
        ST = CB(),
        sV4 = hG(),
        E81 = P6(),
        O92 = h4(),
        T92 = i60(),
        rV4 = _6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        SN1 = {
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
        oV4 = E92(),
        P92 = H81(),
        S92 = tJ(),
        _B = m4(),
        tV4 = _6((A) => {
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
        eV4 = _6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        AK4 = _6((A, B) => {
            let Q = Object.assign(P92.getAwsRegionExtensionConfiguration(A), _B.getDefaultExtensionConfiguration(A), S92.getHttpHandlerExtensionConfiguration(A), tV4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, P92.resolveAwsRegionExtensionConfiguration(Q), _B.resolveDefaultRuntimeConfig(Q), S92.resolveHttpHandlerRuntimeConfig(Q), eV4(Q))
        }, "resolveRuntimeExtensions"),
        jN1 = class extends _B.Client {
            static {
                _6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = oV4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = rV4(B),
                    Z = R92.resolveUserAgentConfig(Q),
                    D = O92.resolveRetryConfig(Z),
                    G = aV4.resolveRegionConfig(D),
                    F = M92.resolveHostHeaderConfig(G),
                    I = E81.resolveEndpointConfig(F),
                    Y = T92.resolveHttpAuthSchemeConfig(I),
                    W = AK4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(R92.getUserAgentPlugin(this.config)), this.middlewareStack.use(O92.getRetryPlugin(this.config)), this.middlewareStack.use(sV4.getContentLengthPlugin(this.config)), this.middlewareStack.use(M92.getHostHeaderPlugin(this.config)), this.middlewareStack.use(iV4.getLoggerPlugin(this.config)), this.middlewareStack.use(nV4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(ST.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: T92.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: _6(async (J) => new ST.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(ST.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        yN1 = y3(),
        es = class A extends _B.ServiceException {
            static {
                _6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        y92 = class A extends es {
            static {
                _6(this, "InvalidRequestException")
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
        k92 = class A extends es {
            static {
                _6(this, "ResourceNotFoundException")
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
        _92 = class A extends es {
            static {
                _6(this, "TooManyRequestsException")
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
        x92 = class A extends es {
            static {
                _6(this, "UnauthorizedException")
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
        v92 = _6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: _B.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        b92 = _6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: _B.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: _B.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        f92 = _6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: b92(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        h92 = _6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: _B.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        g92 = _6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: _B.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        u92 = _6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: _B.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        z81 = HI(),
        BK4 = _6(async (A, B) => {
            let Q = ST.requestBuilder(A, B),
                Z = _B.map({}, _B.isSerializableHeaderValue, {
                    [xN1]: A[_N1]
                });
            Q.bp("/federation/credentials");
            let D = _B.map({
                    [HK4]: [, _B.expectNonNull(A[CK4], "roleName")],
                    [d92]: [, _B.expectNonNull(A[m92], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        QK4 = _6(async (A, B) => {
            let Q = ST.requestBuilder(A, B),
                Z = _B.map({}, _B.isSerializableHeaderValue, {
                    [xN1]: A[_N1]
                });
            Q.bp("/assignment/roles");
            let D = _B.map({
                    [i92]: [, A[p92]],
                    [l92]: [() => A.maxResults !== void 0, () => A[c92].toString()],
                    [d92]: [, _B.expectNonNull(A[m92], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        ZK4 = _6(async (A, B) => {
            let Q = ST.requestBuilder(A, B),
                Z = _B.map({}, _B.isSerializableHeaderValue, {
                    [xN1]: A[_N1]
                });
            Q.bp("/assignment/accounts");
            let D = _B.map({
                    [i92]: [, A[p92]],
                    [l92]: [() => A.maxResults !== void 0, () => A[c92].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        DK4 = _6(async (A, B) => {
            let Q = ST.requestBuilder(A, B),
                Z = _B.map({}, _B.isSerializableHeaderValue, {
                    [xN1]: A[_N1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        GK4 = _6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return kN1(A, B);
            let Q = _B.map({
                    $metadata: Y_(A)
                }),
                Z = _B.expectNonNull(_B.expectObject(await z81.parseJsonBody(A.body, B)), "body"),
                D = _B.take(Z, {
                    roleCredentials: _B._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        FK4 = _6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return kN1(A, B);
            let Q = _B.map({
                    $metadata: Y_(A)
                }),
                Z = _B.expectNonNull(_B.expectObject(await z81.parseJsonBody(A.body, B)), "body"),
                D = _B.take(Z, {
                    nextToken: _B.expectString,
                    roleList: _B._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        IK4 = _6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return kN1(A, B);
            let Q = _B.map({
                    $metadata: Y_(A)
                }),
                Z = _B.expectNonNull(_B.expectObject(await z81.parseJsonBody(A.body, B)), "body"),
                D = _B.take(Z, {
                    accountList: _B._json,
                    nextToken: _B.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        YK4 = _6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return kN1(A, B);
            let Q = _B.map({
                $metadata: Y_(A)
            });
            return await _B.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        kN1 = _6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await z81.parseJsonErrorBody(A.body, B)
                },
                Z = z81.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await JK4(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await XK4(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await VK4(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await KK4(Q, B);
                default:
                    let D = Q.body;
                    return WK4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        WK4 = _B.withBaseException(es),
        JK4 = _6(async (A, B) => {
            let Q = _B.map({}),
                Z = A.body,
                D = _B.take(Z, {
                    message: _B.expectString
                });
            Object.assign(Q, D);
            let G = new y92({
                $metadata: Y_(A),
                ...Q
            });
            return _B.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        XK4 = _6(async (A, B) => {
            let Q = _B.map({}),
                Z = A.body,
                D = _B.take(Z, {
                    message: _B.expectString
                });
            Object.assign(Q, D);
            let G = new k92({
                $metadata: Y_(A),
                ...Q
            });
            return _B.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        VK4 = _6(async (A, B) => {
            let Q = _B.map({}),
                Z = A.body,
                D = _B.take(Z, {
                    message: _B.expectString
                });
            Object.assign(Q, D);
            let G = new _92({
                $metadata: Y_(A),
                ...Q
            });
            return _B.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        KK4 = _6(async (A, B) => {
            let Q = _B.map({}),
                Z = A.body,
                D = _B.take(Z, {
                    message: _B.expectString
                });
            Object.assign(Q, D);
            let G = new x92({
                $metadata: Y_(A),
                ...Q
            });
            return _B.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        Y_ = _6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        m92 = "accountId",
        _N1 = "accessToken",
        d92 = "account_id",
        c92 = "maxResults",
        l92 = "max_result",
        p92 = "nextToken",
        i92 = "next_token",
        CK4 = "roleName",
        HK4 = "role_name",
        xN1 = "x-amz-sso_bearer_token",
        n92 = class extends _B.Command.classBuilder().ep(SN1).m(function(A, B, Q, Z) {
            return [yN1.getSerdePlugin(Q, this.serialize, this.deserialize), E81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(v92, f92).ser(BK4).de(GK4).build() {
            static {
                _6(this, "GetRoleCredentialsCommand")
            }
        },
        o60 = class extends _B.Command.classBuilder().ep(SN1).m(function(A, B, Q, Z) {
            return [yN1.getSerdePlugin(Q, this.serialize, this.deserialize), E81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(h92, void 0).ser(QK4).de(FK4).build() {
            static {
                _6(this, "ListAccountRolesCommand")
            }
        },
        t60 = class extends _B.Command.classBuilder().ep(SN1).m(function(A, B, Q, Z) {
            return [yN1.getSerdePlugin(Q, this.serialize, this.deserialize), E81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(g92, void 0).ser(ZK4).de(IK4).build() {
            static {
                _6(this, "ListAccountsCommand")
            }
        },
        a92 = class extends _B.Command.classBuilder().ep(SN1).m(function(A, B, Q, Z) {
            return [yN1.getSerdePlugin(Q, this.serialize, this.deserialize), E81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(u92, void 0).ser(DK4).de(YK4).build() {
            static {
                _6(this, "LogoutCommand")
            }
        },
        zK4 = {
            GetRoleCredentialsCommand: n92,
            ListAccountRolesCommand: o60,
            ListAccountsCommand: t60,
            LogoutCommand: a92
        },
        s92 = class extends jN1 {
            static {
                _6(this, "SSO")
            }
        };
    _B.createAggregatedClient(zK4, s92);
    var EK4 = ST.createPaginator(jN1, o60, "nextToken", "nextToken", "maxResults"),
        UK4 = ST.createPaginator(jN1, t60, "nextToken", "nextToken", "maxResults")
});
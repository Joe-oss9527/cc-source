var CUA = E((T95, KUA) => {
    var {
        defineProperty: BE1,
        getOwnPropertyDescriptor: lHQ,
        getOwnPropertyNames: pHQ
    } = Object, iHQ = Object.prototype.hasOwnProperty, j6 = (A, B) => BE1(A, "name", {
        value: B,
        configurable: !0
    }), nHQ = (A, B) => {
        for (var Q in B) BE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, aHQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of pHQ(B))
                if (!iHQ.call(A, D) && D !== Q) BE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = lHQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, sHQ = (A) => aHQ(BE1({}, "__esModule", {
        value: !0
    }), A), nEA = {};
    nHQ(nEA, {
        GetRoleCredentialsCommand: () => JUA,
        GetRoleCredentialsRequestFilterSensitiveLog: () => tEA,
        GetRoleCredentialsResponseFilterSensitiveLog: () => AUA,
        InvalidRequestException: () => aEA,
        ListAccountRolesCommand: () => Ye1,
        ListAccountRolesRequestFilterSensitiveLog: () => BUA,
        ListAccountsCommand: () => We1,
        ListAccountsRequestFilterSensitiveLog: () => QUA,
        LogoutCommand: () => XUA,
        LogoutRequestFilterSensitiveLog: () => ZUA,
        ResourceNotFoundException: () => sEA,
        RoleCredentialsFilterSensitiveLog: () => eEA,
        SSO: () => VUA,
        SSOClient: () => ZE1,
        SSOServiceException: () => ui,
        TooManyRequestsException: () => rEA,
        UnauthorizedException: () => oEA,
        __Client: () => yB.Client,
        paginateListAccountRoles: () => qzQ,
        paginateListAccounts: () => NzQ
    });
    KUA.exports = sHQ(nEA);
    var mEA = r91(),
        rHQ = o91(),
        oHQ = t91(),
        dEA = yi(),
        tHQ = H4(),
        dO = CB(),
        eHQ = hG(),
        HQ1 = P6(),
        cEA = h4(),
        lEA = mt1(),
        AzQ = j6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        QE1 = {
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
        BzQ = PEA(),
        pEA = KQ1(),
        iEA = uEA(),
        yB = XQ1(),
        QzQ = j6((A) => {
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
        ZzQ = j6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        DzQ = j6((A, B) => {
            let Q = Object.assign(pEA.getAwsRegionExtensionConfiguration(A), yB.getDefaultExtensionConfiguration(A), iEA.getHttpHandlerExtensionConfiguration(A), QzQ(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, pEA.resolveAwsRegionExtensionConfiguration(Q), yB.resolveDefaultRuntimeConfig(Q), iEA.resolveHttpHandlerRuntimeConfig(Q), ZzQ(Q))
        }, "resolveRuntimeExtensions"),
        ZE1 = class extends yB.Client {
            static {
                j6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = BzQ.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = AzQ(B),
                    Z = dEA.resolveUserAgentConfig(Q),
                    D = cEA.resolveRetryConfig(Z),
                    G = tHQ.resolveRegionConfig(D),
                    F = mEA.resolveHostHeaderConfig(G),
                    I = HQ1.resolveEndpointConfig(F),
                    Y = lEA.resolveHttpAuthSchemeConfig(I),
                    W = DzQ(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(dEA.getUserAgentPlugin(this.config)), this.middlewareStack.use(cEA.getRetryPlugin(this.config)), this.middlewareStack.use(eHQ.getContentLengthPlugin(this.config)), this.middlewareStack.use(mEA.getHostHeaderPlugin(this.config)), this.middlewareStack.use(rHQ.getLoggerPlugin(this.config)), this.middlewareStack.use(oHQ.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(dO.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: lEA.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: j6(async (J) => new dO.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(dO.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        DE1 = y3(),
        ui = class A extends yB.ServiceException {
            static {
                j6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        aEA = class A extends ui {
            static {
                j6(this, "InvalidRequestException")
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
        sEA = class A extends ui {
            static {
                j6(this, "ResourceNotFoundException")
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
        rEA = class A extends ui {
            static {
                j6(this, "TooManyRequestsException")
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
        oEA = class A extends ui {
            static {
                j6(this, "UnauthorizedException")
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
        tEA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        eEA = j6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: yB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: yB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        AUA = j6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: eEA(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        BUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        QUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        ZUA = j6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: yB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        CQ1 = WI(),
        GzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/federation/credentials");
            let D = yB.map({
                    [wzQ]: [, yB.expectNonNull(A[UzQ], "roleName")],
                    [GUA]: [, yB.expectNonNull(A[DUA], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        FzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/assignment/roles");
            let D = yB.map({
                    [WUA]: [, A[YUA]],
                    [IUA]: [() => A.maxResults !== void 0, () => A[FUA].toString()],
                    [GUA]: [, yB.expectNonNull(A[DUA], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        IzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/assignment/accounts");
            let D = yB.map({
                    [WUA]: [, A[YUA]],
                    [IUA]: [() => A.maxResults !== void 0, () => A[FUA].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        YzQ = j6(async (A, B) => {
            let Q = dO.requestBuilder(A, B),
                Z = yB.map({}, yB.isSerializableHeaderValue, {
                    [IE1]: A[FE1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        WzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    roleCredentials: yB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        JzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    nextToken: yB.expectString,
                    roleList: yB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        XzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                    $metadata: my(A)
                }),
                Z = yB.expectNonNull(yB.expectObject(await CQ1.parseJsonBody(A.body, B)), "body"),
                D = yB.take(Z, {
                    accountList: yB._json,
                    nextToken: yB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        VzQ = j6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return GE1(A, B);
            let Q = yB.map({
                $metadata: my(A)
            });
            return await yB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        GE1 = j6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await CQ1.parseJsonErrorBody(A.body, B)
                },
                Z = CQ1.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await CzQ(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await HzQ(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await zzQ(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await EzQ(Q, B);
                default:
                    let D = Q.body;
                    return KzQ({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        KzQ = yB.withBaseException(ui),
        CzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new aEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        HzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new sEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        zzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new rEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        EzQ = j6(async (A, B) => {
            let Q = yB.map({}),
                Z = A.body,
                D = yB.take(Z, {
                    message: yB.expectString
                });
            Object.assign(Q, D);
            let G = new oEA({
                $metadata: my(A),
                ...Q
            });
            return yB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        my = j6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        DUA = "accountId",
        FE1 = "accessToken",
        GUA = "account_id",
        FUA = "maxResults",
        IUA = "max_result",
        YUA = "nextToken",
        WUA = "next_token",
        UzQ = "roleName",
        wzQ = "role_name",
        IE1 = "x-amz-sso_bearer_token",
        JUA = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(tEA, AUA).ser(GzQ).de(WzQ).build() {
            static {
                j6(this, "GetRoleCredentialsCommand")
            }
        },
        Ye1 = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(BUA, void 0).ser(FzQ).de(JzQ).build() {
            static {
                j6(this, "ListAccountRolesCommand")
            }
        },
        We1 = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(QUA, void 0).ser(IzQ).de(XzQ).build() {
            static {
                j6(this, "ListAccountsCommand")
            }
        },
        XUA = class extends yB.Command.classBuilder().ep(QE1).m(function(A, B, Q, Z) {
            return [DE1.getSerdePlugin(Q, this.serialize, this.deserialize), HQ1.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(ZUA, void 0).ser(YzQ).de(VzQ).build() {
            static {
                j6(this, "LogoutCommand")
            }
        },
        $zQ = {
            GetRoleCredentialsCommand: JUA,
            ListAccountRolesCommand: Ye1,
            ListAccountsCommand: We1,
            LogoutCommand: XUA
        },
        VUA = class extends ZE1 {
            static {
                j6(this, "SSO")
            }
        };
    yB.createAggregatedClient($zQ, VUA);
    var qzQ = dO.createPaginator(ZE1, Ye1, "nextToken", "nextToken", "maxResults"),
        NzQ = dO.createPaginator(ZE1, We1, "nextToken", "nextToken", "maxResults")
});
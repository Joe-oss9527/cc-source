var JU2 = E((fq5, WU2) => {
    var {
        defineProperty: aM1,
        getOwnPropertyDescriptor: km4,
        getOwnPropertyNames: _m4
    } = Object, xm4 = Object.prototype.hasOwnProperty, v6 = (A, B) => aM1(A, "name", {
        value: B,
        configurable: !0
    }), vm4 = (A, B) => {
        for (var Q in B) aM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, bm4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _m4(B))
                if (!xm4.call(A, D) && D !== Q) aM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = km4(B, D)) || Z.enumerable
                })
        }
        return A
    }, fm4 = (A) => bm4(aM1({}, "__esModule", {
        value: !0
    }), A), cE2 = {};
    vm4(cE2, {
        GetRoleCredentialsCommand: () => FU2,
        GetRoleCredentialsRequestFilterSensitiveLog: () => aE2,
        GetRoleCredentialsResponseFilterSensitiveLog: () => rE2,
        InvalidRequestException: () => lE2,
        ListAccountRolesCommand: () => tD0,
        ListAccountRolesRequestFilterSensitiveLog: () => oE2,
        ListAccountsCommand: () => eD0,
        ListAccountsRequestFilterSensitiveLog: () => tE2,
        LogoutCommand: () => IU2,
        LogoutRequestFilterSensitiveLog: () => eE2,
        ResourceNotFoundException: () => pE2,
        RoleCredentialsFilterSensitiveLog: () => sE2,
        SSO: () => YU2,
        SSOClient: () => rM1,
        SSOServiceException: () => Ho,
        TooManyRequestsException: () => iE2,
        UnauthorizedException: () => nE2,
        __Client: () => vB.Client,
        paginateListAccountRoles: () => Wd4,
        paginateListAccounts: () => Jd4
    });
    WU2.exports = fm4(cE2);
    var fE2 = CM1(),
        hm4 = zM1(),
        gm4 = wM1(),
        hE2 = D51(),
        um4 = H4(),
        IP = CB(),
        mm4 = hG(),
        W51 = P6(),
        gE2 = h4(),
        uE2 = aD0(),
        dm4 = v6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        sM1 = {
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
        cm4 = bE2(),
        mE2 = mM1(),
        dE2 = TC(),
        vB = M8(),
        lm4 = v6((A) => {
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
        pm4 = v6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        im4 = v6((A, B) => {
            let Q = Object.assign(mE2.getAwsRegionExtensionConfiguration(A), vB.getDefaultExtensionConfiguration(A), dE2.getHttpHandlerExtensionConfiguration(A), lm4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, mE2.resolveAwsRegionExtensionConfiguration(Q), vB.resolveDefaultRuntimeConfig(Q), dE2.resolveHttpHandlerRuntimeConfig(Q), pm4(Q))
        }, "resolveRuntimeExtensions"),
        rM1 = class extends vB.Client {
            static {
                v6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = cm4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = dm4(B),
                    Z = hE2.resolveUserAgentConfig(Q),
                    D = gE2.resolveRetryConfig(Z),
                    G = um4.resolveRegionConfig(D),
                    F = fE2.resolveHostHeaderConfig(G),
                    I = W51.resolveEndpointConfig(F),
                    Y = uE2.resolveHttpAuthSchemeConfig(I),
                    W = im4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(hE2.getUserAgentPlugin(this.config)), this.middlewareStack.use(gE2.getRetryPlugin(this.config)), this.middlewareStack.use(mm4.getContentLengthPlugin(this.config)), this.middlewareStack.use(fE2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(hm4.getLoggerPlugin(this.config)), this.middlewareStack.use(gm4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(IP.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: uE2.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: v6(async (J) => new IP.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(IP.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        oM1 = y3(),
        Ho = class A extends vB.ServiceException {
            static {
                v6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        lE2 = class A extends Ho {
            static {
                v6(this, "InvalidRequestException")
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
        pE2 = class A extends Ho {
            static {
                v6(this, "ResourceNotFoundException")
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
        iE2 = class A extends Ho {
            static {
                v6(this, "TooManyRequestsException")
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
        nE2 = class A extends Ho {
            static {
                v6(this, "UnauthorizedException")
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
        aE2 = v6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: vB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        sE2 = v6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: vB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: vB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        rE2 = v6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: sE2(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        oE2 = v6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: vB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        tE2 = v6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: vB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        eE2 = v6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: vB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        Y51 = vV(),
        nm4 = v6(async (A, B) => {
            let Q = IP.requestBuilder(A, B),
                Z = vB.map({}, vB.isSerializableHeaderValue, {
                    [AR1]: A[eM1]
                });
            Q.bp("/federation/credentials");
            let D = vB.map({
                    [Id4]: [, vB.expectNonNull(A[Fd4], "roleName")],
                    [BU2]: [, vB.expectNonNull(A[AU2], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        am4 = v6(async (A, B) => {
            let Q = IP.requestBuilder(A, B),
                Z = vB.map({}, vB.isSerializableHeaderValue, {
                    [AR1]: A[eM1]
                });
            Q.bp("/assignment/roles");
            let D = vB.map({
                    [GU2]: [, A[DU2]],
                    [ZU2]: [() => A.maxResults !== void 0, () => A[QU2].toString()],
                    [BU2]: [, vB.expectNonNull(A[AU2], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        sm4 = v6(async (A, B) => {
            let Q = IP.requestBuilder(A, B),
                Z = vB.map({}, vB.isSerializableHeaderValue, {
                    [AR1]: A[eM1]
                });
            Q.bp("/assignment/accounts");
            let D = vB.map({
                    [GU2]: [, A[DU2]],
                    [ZU2]: [() => A.maxResults !== void 0, () => A[QU2].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        rm4 = v6(async (A, B) => {
            let Q = IP.requestBuilder(A, B),
                Z = vB.map({}, vB.isSerializableHeaderValue, {
                    [AR1]: A[eM1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        om4 = v6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return tM1(A, B);
            let Q = vB.map({
                    $metadata: S_(A)
                }),
                Z = vB.expectNonNull(vB.expectObject(await Y51.parseJsonBody(A.body, B)), "body"),
                D = vB.take(Z, {
                    roleCredentials: vB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        tm4 = v6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return tM1(A, B);
            let Q = vB.map({
                    $metadata: S_(A)
                }),
                Z = vB.expectNonNull(vB.expectObject(await Y51.parseJsonBody(A.body, B)), "body"),
                D = vB.take(Z, {
                    nextToken: vB.expectString,
                    roleList: vB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        em4 = v6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return tM1(A, B);
            let Q = vB.map({
                    $metadata: S_(A)
                }),
                Z = vB.expectNonNull(vB.expectObject(await Y51.parseJsonBody(A.body, B)), "body"),
                D = vB.take(Z, {
                    accountList: vB._json,
                    nextToken: vB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        Ad4 = v6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return tM1(A, B);
            let Q = vB.map({
                $metadata: S_(A)
            });
            return await vB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        tM1 = v6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await Y51.parseJsonErrorBody(A.body, B)
                },
                Z = Y51.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await Qd4(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await Zd4(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await Dd4(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await Gd4(Q, B);
                default:
                    let D = Q.body;
                    return Bd4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        Bd4 = vB.withBaseException(Ho),
        Qd4 = v6(async (A, B) => {
            let Q = vB.map({}),
                Z = A.body,
                D = vB.take(Z, {
                    message: vB.expectString
                });
            Object.assign(Q, D);
            let G = new lE2({
                $metadata: S_(A),
                ...Q
            });
            return vB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        Zd4 = v6(async (A, B) => {
            let Q = vB.map({}),
                Z = A.body,
                D = vB.take(Z, {
                    message: vB.expectString
                });
            Object.assign(Q, D);
            let G = new pE2({
                $metadata: S_(A),
                ...Q
            });
            return vB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        Dd4 = v6(async (A, B) => {
            let Q = vB.map({}),
                Z = A.body,
                D = vB.take(Z, {
                    message: vB.expectString
                });
            Object.assign(Q, D);
            let G = new iE2({
                $metadata: S_(A),
                ...Q
            });
            return vB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        Gd4 = v6(async (A, B) => {
            let Q = vB.map({}),
                Z = A.body,
                D = vB.take(Z, {
                    message: vB.expectString
                });
            Object.assign(Q, D);
            let G = new nE2({
                $metadata: S_(A),
                ...Q
            });
            return vB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        S_ = v6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        AU2 = "accountId",
        eM1 = "accessToken",
        BU2 = "account_id",
        QU2 = "maxResults",
        ZU2 = "max_result",
        DU2 = "nextToken",
        GU2 = "next_token",
        Fd4 = "roleName",
        Id4 = "role_name",
        AR1 = "x-amz-sso_bearer_token",
        FU2 = class extends vB.Command.classBuilder().ep(sM1).m(function(A, B, Q, Z) {
            return [oM1.getSerdePlugin(Q, this.serialize, this.deserialize), W51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(aE2, rE2).ser(nm4).de(om4).build() {
            static {
                v6(this, "GetRoleCredentialsCommand")
            }
        },
        tD0 = class extends vB.Command.classBuilder().ep(sM1).m(function(A, B, Q, Z) {
            return [oM1.getSerdePlugin(Q, this.serialize, this.deserialize), W51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(oE2, void 0).ser(am4).de(tm4).build() {
            static {
                v6(this, "ListAccountRolesCommand")
            }
        },
        eD0 = class extends vB.Command.classBuilder().ep(sM1).m(function(A, B, Q, Z) {
            return [oM1.getSerdePlugin(Q, this.serialize, this.deserialize), W51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(tE2, void 0).ser(sm4).de(em4).build() {
            static {
                v6(this, "ListAccountsCommand")
            }
        },
        IU2 = class extends vB.Command.classBuilder().ep(sM1).m(function(A, B, Q, Z) {
            return [oM1.getSerdePlugin(Q, this.serialize, this.deserialize), W51.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(eE2, void 0).ser(rm4).de(Ad4).build() {
            static {
                v6(this, "LogoutCommand")
            }
        },
        Yd4 = {
            GetRoleCredentialsCommand: FU2,
            ListAccountRolesCommand: tD0,
            ListAccountsCommand: eD0,
            LogoutCommand: IU2
        },
        YU2 = class extends rM1 {
            static {
                v6(this, "SSO")
            }
        };
    vB.createAggregatedClient(Yd4, YU2);
    var Wd4 = IP.createPaginator(rM1, tD0, "nextToken", "nextToken", "maxResults"),
        Jd4 = IP.createPaginator(rM1, eD0, "nextToken", "nextToken", "maxResults")
});
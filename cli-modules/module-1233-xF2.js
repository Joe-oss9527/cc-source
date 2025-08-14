var xF2 = E((iU5, _F2) => {
    var {
        defineProperty: xL1,
        getOwnPropertyDescriptor: KO4,
        getOwnPropertyNames: CO4
    } = Object, HO4 = Object.prototype.hasOwnProperty, x6 = (A, B) => xL1(A, "name", {
        value: B,
        configurable: !0
    }), zO4 = (A, B) => {
        for (var Q in B) xL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, EO4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of CO4(B))
                if (!HO4.call(A, D) && D !== Q) xL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = KO4(B, D)) || Z.enumerable
                })
        }
        return A
    }, UO4 = (A) => EO4(xL1({}, "__esModule", {
        value: !0
    }), A), KF2 = {};
    zO4(KF2, {
        GetRoleCredentialsCommand: () => jF2,
        GetRoleCredentialsRequestFilterSensitiveLog: () => UF2,
        GetRoleCredentialsResponseFilterSensitiveLog: () => $F2,
        InvalidRequestException: () => CF2,
        ListAccountRolesCommand: () => r30,
        ListAccountRolesRequestFilterSensitiveLog: () => qF2,
        ListAccountsCommand: () => o30,
        ListAccountsRequestFilterSensitiveLog: () => NF2,
        LogoutCommand: () => yF2,
        LogoutRequestFilterSensitiveLog: () => LF2,
        ResourceNotFoundException: () => HF2,
        RoleCredentialsFilterSensitiveLog: () => wF2,
        SSO: () => kF2,
        SSOClient: () => bL1,
        SSOServiceException: () => vr,
        TooManyRequestsException: () => zF2,
        UnauthorizedException: () => EF2,
        __Client: () => xB.Client,
        paginateListAccountRoles: () => lO4,
        paginateListAccounts: () => pO4
    });
    _F2.exports = UO4(KF2);
    var IF2 = T81(),
        wO4 = P81(),
        $O4 = S81(),
        YF2 = yr(),
        qO4 = H4(),
        sT = CB(),
        NO4 = hG(),
        g81 = P6(),
        WF2 = h4(),
        JF2 = p30(),
        LO4 = x6((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "awsssoportal"
            })
        }, "resolveClientEndpointParameters"),
        vL1 = {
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
        MO4 = AF2(),
        XF2 = f81(),
        VF2 = xV(),
        xB = E6(),
        RO4 = x6((A) => {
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
        OO4 = x6((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        TO4 = x6((A, B) => {
            let Q = Object.assign(XF2.getAwsRegionExtensionConfiguration(A), xB.getDefaultExtensionConfiguration(A), VF2.getHttpHandlerExtensionConfiguration(A), RO4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, XF2.resolveAwsRegionExtensionConfiguration(Q), xB.resolveDefaultRuntimeConfig(Q), VF2.resolveHttpHandlerRuntimeConfig(Q), OO4(Q))
        }, "resolveRuntimeExtensions"),
        bL1 = class extends xB.Client {
            static {
                x6(this, "SSOClient")
            }
            config;
            constructor(...[A]) {
                let B = MO4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = LO4(B),
                    Z = YF2.resolveUserAgentConfig(Q),
                    D = WF2.resolveRetryConfig(Z),
                    G = qO4.resolveRegionConfig(D),
                    F = IF2.resolveHostHeaderConfig(G),
                    I = g81.resolveEndpointConfig(F),
                    Y = JF2.resolveHttpAuthSchemeConfig(I),
                    W = TO4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(YF2.getUserAgentPlugin(this.config)), this.middlewareStack.use(WF2.getRetryPlugin(this.config)), this.middlewareStack.use(NO4.getContentLengthPlugin(this.config)), this.middlewareStack.use(IF2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(wO4.getLoggerPlugin(this.config)), this.middlewareStack.use($O4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(sT.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: JF2.defaultSSOHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: x6(async (J) => new sT.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(sT.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        fL1 = y3(),
        vr = class A extends xB.ServiceException {
            static {
                x6(this, "SSOServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        CF2 = class A extends vr {
            static {
                x6(this, "InvalidRequestException")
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
        HF2 = class A extends vr {
            static {
                x6(this, "ResourceNotFoundException")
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
        zF2 = class A extends vr {
            static {
                x6(this, "TooManyRequestsException")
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
        EF2 = class A extends vr {
            static {
                x6(this, "UnauthorizedException")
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
        UF2 = x6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: xB.SENSITIVE_STRING
            }
        }), "GetRoleCredentialsRequestFilterSensitiveLog"),
        wF2 = x6((A) => ({
            ...A,
            ...A.secretAccessKey && {
                secretAccessKey: xB.SENSITIVE_STRING
            },
            ...A.sessionToken && {
                sessionToken: xB.SENSITIVE_STRING
            }
        }), "RoleCredentialsFilterSensitiveLog"),
        $F2 = x6((A) => ({
            ...A,
            ...A.roleCredentials && {
                roleCredentials: wF2(A.roleCredentials)
            }
        }), "GetRoleCredentialsResponseFilterSensitiveLog"),
        qF2 = x6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: xB.SENSITIVE_STRING
            }
        }), "ListAccountRolesRequestFilterSensitiveLog"),
        NF2 = x6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: xB.SENSITIVE_STRING
            }
        }), "ListAccountsRequestFilterSensitiveLog"),
        LF2 = x6((A) => ({
            ...A,
            ...A.accessToken && {
                accessToken: xB.SENSITIVE_STRING
            }
        }), "LogoutRequestFilterSensitiveLog"),
        h81 = UI(),
        PO4 = x6(async (A, B) => {
            let Q = sT.requestBuilder(A, B),
                Z = xB.map({}, xB.isSerializableHeaderValue, {
                    [uL1]: A[gL1]
                });
            Q.bp("/federation/credentials");
            let D = xB.map({
                    [dO4]: [, xB.expectNonNull(A[mO4], "roleName")],
                    [RF2]: [, xB.expectNonNull(A[MF2], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_GetRoleCredentialsCommand"),
        SO4 = x6(async (A, B) => {
            let Q = sT.requestBuilder(A, B),
                Z = xB.map({}, xB.isSerializableHeaderValue, {
                    [uL1]: A[gL1]
                });
            Q.bp("/assignment/roles");
            let D = xB.map({
                    [SF2]: [, A[PF2]],
                    [TF2]: [() => A.maxResults !== void 0, () => A[OF2].toString()],
                    [RF2]: [, xB.expectNonNull(A[MF2], "accountId")]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountRolesCommand"),
        jO4 = x6(async (A, B) => {
            let Q = sT.requestBuilder(A, B),
                Z = xB.map({}, xB.isSerializableHeaderValue, {
                    [uL1]: A[gL1]
                });
            Q.bp("/assignment/accounts");
            let D = xB.map({
                    [SF2]: [, A[PF2]],
                    [TF2]: [() => A.maxResults !== void 0, () => A[OF2].toString()]
                }),
                G;
            return Q.m("GET").h(Z).q(D).b(G), Q.build()
        }, "se_ListAccountsCommand"),
        yO4 = x6(async (A, B) => {
            let Q = sT.requestBuilder(A, B),
                Z = xB.map({}, xB.isSerializableHeaderValue, {
                    [uL1]: A[gL1]
                });
            Q.bp("/logout");
            let D;
            return Q.m("POST").h(Z).b(D), Q.build()
        }, "se_LogoutCommand"),
        kO4 = x6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return hL1(A, B);
            let Q = xB.map({
                    $metadata: w_(A)
                }),
                Z = xB.expectNonNull(xB.expectObject(await h81.parseJsonBody(A.body, B)), "body"),
                D = xB.take(Z, {
                    roleCredentials: xB._json
                });
            return Object.assign(Q, D), Q
        }, "de_GetRoleCredentialsCommand"),
        _O4 = x6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return hL1(A, B);
            let Q = xB.map({
                    $metadata: w_(A)
                }),
                Z = xB.expectNonNull(xB.expectObject(await h81.parseJsonBody(A.body, B)), "body"),
                D = xB.take(Z, {
                    nextToken: xB.expectString,
                    roleList: xB._json
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountRolesCommand"),
        xO4 = x6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return hL1(A, B);
            let Q = xB.map({
                    $metadata: w_(A)
                }),
                Z = xB.expectNonNull(xB.expectObject(await h81.parseJsonBody(A.body, B)), "body"),
                D = xB.take(Z, {
                    accountList: xB._json,
                    nextToken: xB.expectString
                });
            return Object.assign(Q, D), Q
        }, "de_ListAccountsCommand"),
        vO4 = x6(async (A, B) => {
            if (A.statusCode !== 200 && A.statusCode >= 300) return hL1(A, B);
            let Q = xB.map({
                $metadata: w_(A)
            });
            return await xB.collectBody(A.body, B), Q
        }, "de_LogoutCommand"),
        hL1 = x6(async (A, B) => {
            let Q = {
                    ...A,
                    body: await h81.parseJsonErrorBody(A.body, B)
                },
                Z = h81.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InvalidRequestException":
                case "com.amazonaws.sso#InvalidRequestException":
                    throw await fO4(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.sso#ResourceNotFoundException":
                    throw await hO4(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.sso#TooManyRequestsException":
                    throw await gO4(Q, B);
                case "UnauthorizedException":
                case "com.amazonaws.sso#UnauthorizedException":
                    throw await uO4(Q, B);
                default:
                    let D = Q.body;
                    return bO4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        bO4 = xB.withBaseException(vr),
        fO4 = x6(async (A, B) => {
            let Q = xB.map({}),
                Z = A.body,
                D = xB.take(Z, {
                    message: xB.expectString
                });
            Object.assign(Q, D);
            let G = new CF2({
                $metadata: w_(A),
                ...Q
            });
            return xB.decorateServiceException(G, A.body)
        }, "de_InvalidRequestExceptionRes"),
        hO4 = x6(async (A, B) => {
            let Q = xB.map({}),
                Z = A.body,
                D = xB.take(Z, {
                    message: xB.expectString
                });
            Object.assign(Q, D);
            let G = new HF2({
                $metadata: w_(A),
                ...Q
            });
            return xB.decorateServiceException(G, A.body)
        }, "de_ResourceNotFoundExceptionRes"),
        gO4 = x6(async (A, B) => {
            let Q = xB.map({}),
                Z = A.body,
                D = xB.take(Z, {
                    message: xB.expectString
                });
            Object.assign(Q, D);
            let G = new zF2({
                $metadata: w_(A),
                ...Q
            });
            return xB.decorateServiceException(G, A.body)
        }, "de_TooManyRequestsExceptionRes"),
        uO4 = x6(async (A, B) => {
            let Q = xB.map({}),
                Z = A.body,
                D = xB.take(Z, {
                    message: xB.expectString
                });
            Object.assign(Q, D);
            let G = new EF2({
                $metadata: w_(A),
                ...Q
            });
            return xB.decorateServiceException(G, A.body)
        }, "de_UnauthorizedExceptionRes"),
        w_ = x6((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        MF2 = "accountId",
        gL1 = "accessToken",
        RF2 = "account_id",
        OF2 = "maxResults",
        TF2 = "max_result",
        PF2 = "nextToken",
        SF2 = "next_token",
        mO4 = "roleName",
        dO4 = "role_name",
        uL1 = "x-amz-sso_bearer_token",
        jF2 = class extends xB.Command.classBuilder().ep(vL1).m(function(A, B, Q, Z) {
            return [fL1.getSerdePlugin(Q, this.serialize, this.deserialize), g81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "GetRoleCredentials", {}).n("SSOClient", "GetRoleCredentialsCommand").f(UF2, $F2).ser(PO4).de(kO4).build() {
            static {
                x6(this, "GetRoleCredentialsCommand")
            }
        },
        r30 = class extends xB.Command.classBuilder().ep(vL1).m(function(A, B, Q, Z) {
            return [fL1.getSerdePlugin(Q, this.serialize, this.deserialize), g81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccountRoles", {}).n("SSOClient", "ListAccountRolesCommand").f(qF2, void 0).ser(SO4).de(_O4).build() {
            static {
                x6(this, "ListAccountRolesCommand")
            }
        },
        o30 = class extends xB.Command.classBuilder().ep(vL1).m(function(A, B, Q, Z) {
            return [fL1.getSerdePlugin(Q, this.serialize, this.deserialize), g81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "ListAccounts", {}).n("SSOClient", "ListAccountsCommand").f(NF2, void 0).ser(jO4).de(xO4).build() {
            static {
                x6(this, "ListAccountsCommand")
            }
        },
        yF2 = class extends xB.Command.classBuilder().ep(vL1).m(function(A, B, Q, Z) {
            return [fL1.getSerdePlugin(Q, this.serialize, this.deserialize), g81.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("SWBPortalService", "Logout", {}).n("SSOClient", "LogoutCommand").f(LF2, void 0).ser(yO4).de(vO4).build() {
            static {
                x6(this, "LogoutCommand")
            }
        },
        cO4 = {
            GetRoleCredentialsCommand: jF2,
            ListAccountRolesCommand: r30,
            ListAccountsCommand: o30,
            LogoutCommand: yF2
        },
        kF2 = class extends bL1 {
            static {
                x6(this, "SSO")
            }
        };
    xB.createAggregatedClient(cO4, kF2);
    var lO4 = sT.createPaginator(bL1, r30, "nextToken", "nextToken", "maxResults"),
        pO4 = sT.createPaginator(bL1, o30, "nextToken", "nextToken", "maxResults")
});
var mX2 = E((vw5, uX2) => {
    var {
        defineProperty: eL1,
        getOwnPropertyDescriptor: ty4,
        getOwnPropertyNames: ey4
    } = Object, Ak4 = Object.prototype.hasOwnProperty, HA = (A, B) => eL1(A, "name", {
        value: B,
        configurable: !0
    }), Bk4 = (A, B) => {
        for (var Q in B) eL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qk4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ey4(B))
                if (!Ak4.call(A, D) && D !== Q) eL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ty4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zk4 = (A) => Qk4(eL1({}, "__esModule", {
        value: !0
    }), A), sJ2 = {};
    Bk4(sJ2, {
        AmbiguousRoleResolutionType: () => Kk4,
        CognitoIdentity: () => gX2,
        CognitoIdentityClient: () => JZ0,
        CognitoIdentityServiceException: () => RC,
        ConcurrentModificationException: () => FX2,
        CreateIdentityPoolCommand: () => EX2,
        CredentialsFilterSensitiveLog: () => YX2,
        DeleteIdentitiesCommand: () => UX2,
        DeleteIdentityPoolCommand: () => wX2,
        DescribeIdentityCommand: () => $X2,
        DescribeIdentityPoolCommand: () => qX2,
        DeveloperUserAlreadyRegisteredException: () => GX2,
        ErrorCode: () => Ck4,
        ExternalServiceException: () => ZX2,
        GetCredentialsForIdentityCommand: () => NX2,
        GetCredentialsForIdentityInputFilterSensitiveLog: () => IX2,
        GetCredentialsForIdentityResponseFilterSensitiveLog: () => WX2,
        GetIdCommand: () => LX2,
        GetIdInputFilterSensitiveLog: () => JX2,
        GetIdentityPoolRolesCommand: () => MX2,
        GetOpenIdTokenCommand: () => RX2,
        GetOpenIdTokenForDeveloperIdentityCommand: () => OX2,
        GetOpenIdTokenForDeveloperIdentityInputFilterSensitiveLog: () => KX2,
        GetOpenIdTokenForDeveloperIdentityResponseFilterSensitiveLog: () => CX2,
        GetOpenIdTokenInputFilterSensitiveLog: () => XX2,
        GetOpenIdTokenResponseFilterSensitiveLog: () => VX2,
        GetPrincipalTagAttributeMapCommand: () => TX2,
        InternalErrorException: () => rJ2,
        InvalidIdentityPoolConfigurationException: () => DX2,
        InvalidParameterException: () => oJ2,
        LimitExceededException: () => tJ2,
        ListIdentitiesCommand: () => PX2,
        ListIdentityPoolsCommand: () => XZ0,
        ListTagsForResourceCommand: () => SX2,
        LookupDeveloperIdentityCommand: () => jX2,
        MappingRuleMatchType: () => Hk4,
        MergeDeveloperIdentitiesCommand: () => yX2,
        NotAuthorizedException: () => eJ2,
        ResourceConflictException: () => AX2,
        ResourceNotFoundException: () => QX2,
        RoleMappingType: () => zk4,
        SetIdentityPoolRolesCommand: () => kX2,
        SetPrincipalTagAttributeMapCommand: () => _X2,
        TagResourceCommand: () => xX2,
        TooManyRequestsException: () => BX2,
        UnlinkDeveloperIdentityCommand: () => vX2,
        UnlinkIdentityCommand: () => bX2,
        UnlinkIdentityInputFilterSensitiveLog: () => HX2,
        UntagResourceCommand: () => fX2,
        UpdateIdentityPoolCommand: () => hX2,
        __Client: () => KA.Client,
        paginateListIdentityPools: () => O_4
    });
    uX2.exports = Zk4(sJ2);
    var lJ2 = T81(),
        Dk4 = P81(),
        Gk4 = S81(),
        pJ2 = yr(),
        Fk4 = H4(),
        tL1 = CB(),
        Ik4 = hG(),
        qZ = P6(),
        iJ2 = h4(),
        nJ2 = g30(),
        Yk4 = HA((A) => {
            return Object.assign(A, {
                useDualstackEndpoint: A.useDualstackEndpoint ?? !1,
                useFipsEndpoint: A.useFipsEndpoint ?? !1,
                defaultSigningName: "cognito-identity"
            })
        }, "resolveClientEndpointParameters"),
        aZ = {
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
        Wk4 = cJ2(),
        aJ2 = f81(),
        WZ0 = xV(),
        KA = E6(),
        Jk4 = HA((A) => {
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
        Xk4 = HA((A) => {
            return {
                httpAuthSchemes: A.httpAuthSchemes(),
                httpAuthSchemeProvider: A.httpAuthSchemeProvider(),
                credentials: A.credentials()
            }
        }, "resolveHttpAuthRuntimeConfig"),
        Vk4 = HA((A, B) => {
            let Q = Object.assign(aJ2.getAwsRegionExtensionConfiguration(A), KA.getDefaultExtensionConfiguration(A), WZ0.getHttpHandlerExtensionConfiguration(A), Jk4(A));
            return B.forEach((Z) => Z.configure(Q)), Object.assign(A, aJ2.resolveAwsRegionExtensionConfiguration(Q), KA.resolveDefaultRuntimeConfig(Q), WZ0.resolveHttpHandlerRuntimeConfig(Q), Xk4(Q))
        }, "resolveRuntimeExtensions"),
        JZ0 = class extends KA.Client {
            static {
                HA(this, "CognitoIdentityClient")
            }
            config;
            constructor(...[A]) {
                let B = Wk4.getRuntimeConfig(A || {});
                super(B);
                this.initConfig = B;
                let Q = Yk4(B),
                    Z = pJ2.resolveUserAgentConfig(Q),
                    D = iJ2.resolveRetryConfig(Z),
                    G = Fk4.resolveRegionConfig(D),
                    F = lJ2.resolveHostHeaderConfig(G),
                    I = qZ.resolveEndpointConfig(F),
                    Y = nJ2.resolveHttpAuthSchemeConfig(I),
                    W = Vk4(Y, A?.extensions || []);
                this.config = W, this.middlewareStack.use(pJ2.getUserAgentPlugin(this.config)), this.middlewareStack.use(iJ2.getRetryPlugin(this.config)), this.middlewareStack.use(Ik4.getContentLengthPlugin(this.config)), this.middlewareStack.use(lJ2.getHostHeaderPlugin(this.config)), this.middlewareStack.use(Dk4.getLoggerPlugin(this.config)), this.middlewareStack.use(Gk4.getRecursionDetectionPlugin(this.config)), this.middlewareStack.use(tL1.getHttpAuthSchemeEndpointRuleSetPlugin(this.config, {
                    httpAuthSchemeParametersProvider: nJ2.defaultCognitoIdentityHttpAuthSchemeParametersProvider,
                    identityProviderConfigProvider: HA(async (J) => new tL1.DefaultIdentityProviderConfig({
                        "aws.auth#sigv4": J.credentials
                    }), "identityProviderConfigProvider")
                })), this.middlewareStack.use(tL1.getHttpSigningPlugin(this.config))
            }
            destroy() {
                super.destroy()
            }
        },
        sZ = y3(),
        WG = UI(),
        RC = class A extends KA.ServiceException {
            static {
                HA(this, "CognitoIdentityServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Kk4 = {
            AUTHENTICATED_ROLE: "AuthenticatedRole",
            DENY: "Deny"
        },
        rJ2 = class A extends RC {
            static {
                HA(this, "InternalErrorException")
            }
            name = "InternalErrorException";
            $fault = "server";
            constructor(B) {
                super({
                    name: "InternalErrorException",
                    $fault: "server",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        oJ2 = class A extends RC {
            static {
                HA(this, "InvalidParameterException")
            }
            name = "InvalidParameterException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidParameterException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        tJ2 = class A extends RC {
            static {
                HA(this, "LimitExceededException")
            }
            name = "LimitExceededException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "LimitExceededException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        eJ2 = class A extends RC {
            static {
                HA(this, "NotAuthorizedException")
            }
            name = "NotAuthorizedException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "NotAuthorizedException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        AX2 = class A extends RC {
            static {
                HA(this, "ResourceConflictException")
            }
            name = "ResourceConflictException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ResourceConflictException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        BX2 = class A extends RC {
            static {
                HA(this, "TooManyRequestsException")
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
        Ck4 = {
            ACCESS_DENIED: "AccessDenied",
            INTERNAL_SERVER_ERROR: "InternalServerError"
        },
        QX2 = class A extends RC {
            static {
                HA(this, "ResourceNotFoundException")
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
        ZX2 = class A extends RC {
            static {
                HA(this, "ExternalServiceException")
            }
            name = "ExternalServiceException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ExternalServiceException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        DX2 = class A extends RC {
            static {
                HA(this, "InvalidIdentityPoolConfigurationException")
            }
            name = "InvalidIdentityPoolConfigurationException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidIdentityPoolConfigurationException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        Hk4 = {
            CONTAINS: "Contains",
            EQUALS: "Equals",
            NOT_EQUAL: "NotEqual",
            STARTS_WITH: "StartsWith"
        },
        zk4 = {
            RULES: "Rules",
            TOKEN: "Token"
        },
        GX2 = class A extends RC {
            static {
                HA(this, "DeveloperUserAlreadyRegisteredException")
            }
            name = "DeveloperUserAlreadyRegisteredException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "DeveloperUserAlreadyRegisteredException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        FX2 = class A extends RC {
            static {
                HA(this, "ConcurrentModificationException")
            }
            name = "ConcurrentModificationException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ConcurrentModificationException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        IX2 = HA((A) => ({
            ...A,
            ...A.Logins && {
                Logins: KA.SENSITIVE_STRING
            }
        }), "GetCredentialsForIdentityInputFilterSensitiveLog"),
        YX2 = HA((A) => ({
            ...A,
            ...A.SecretKey && {
                SecretKey: KA.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        WX2 = HA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: YX2(A.Credentials)
            }
        }), "GetCredentialsForIdentityResponseFilterSensitiveLog"),
        JX2 = HA((A) => ({
            ...A,
            ...A.Logins && {
                Logins: KA.SENSITIVE_STRING
            }
        }), "GetIdInputFilterSensitiveLog"),
        XX2 = HA((A) => ({
            ...A,
            ...A.Logins && {
                Logins: KA.SENSITIVE_STRING
            }
        }), "GetOpenIdTokenInputFilterSensitiveLog"),
        VX2 = HA((A) => ({
            ...A,
            ...A.Token && {
                Token: KA.SENSITIVE_STRING
            }
        }), "GetOpenIdTokenResponseFilterSensitiveLog"),
        KX2 = HA((A) => ({
            ...A,
            ...A.Logins && {
                Logins: KA.SENSITIVE_STRING
            }
        }), "GetOpenIdTokenForDeveloperIdentityInputFilterSensitiveLog"),
        CX2 = HA((A) => ({
            ...A,
            ...A.Token && {
                Token: KA.SENSITIVE_STRING
            }
        }), "GetOpenIdTokenForDeveloperIdentityResponseFilterSensitiveLog"),
        HX2 = HA((A) => ({
            ...A,
            ...A.Logins && {
                Logins: KA.SENSITIVE_STRING
            }
        }), "UnlinkIdentityInputFilterSensitiveLog"),
        Ek4 = HA(async (A, B) => {
            let Q = NZ("CreateIdentityPool"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_CreateIdentityPoolCommand"),
        Uk4 = HA(async (A, B) => {
            let Q = NZ("DeleteIdentities"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_DeleteIdentitiesCommand"),
        wk4 = HA(async (A, B) => {
            let Q = NZ("DeleteIdentityPool"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_DeleteIdentityPoolCommand"),
        $k4 = HA(async (A, B) => {
            let Q = NZ("DescribeIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_DescribeIdentityCommand"),
        qk4 = HA(async (A, B) => {
            let Q = NZ("DescribeIdentityPool"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_DescribeIdentityPoolCommand"),
        Nk4 = HA(async (A, B) => {
            let Q = NZ("GetCredentialsForIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetCredentialsForIdentityCommand"),
        Lk4 = HA(async (A, B) => {
            let Q = NZ("GetId"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetIdCommand"),
        Mk4 = HA(async (A, B) => {
            let Q = NZ("GetIdentityPoolRoles"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetIdentityPoolRolesCommand"),
        Rk4 = HA(async (A, B) => {
            let Q = NZ("GetOpenIdToken"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetOpenIdTokenCommand"),
        Ok4 = HA(async (A, B) => {
            let Q = NZ("GetOpenIdTokenForDeveloperIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetOpenIdTokenForDeveloperIdentityCommand"),
        Tk4 = HA(async (A, B) => {
            let Q = NZ("GetPrincipalTagAttributeMap"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_GetPrincipalTagAttributeMapCommand"),
        Pk4 = HA(async (A, B) => {
            let Q = NZ("ListIdentities"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_ListIdentitiesCommand"),
        Sk4 = HA(async (A, B) => {
            let Q = NZ("ListIdentityPools"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_ListIdentityPoolsCommand"),
        jk4 = HA(async (A, B) => {
            let Q = NZ("ListTagsForResource"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_ListTagsForResourceCommand"),
        yk4 = HA(async (A, B) => {
            let Q = NZ("LookupDeveloperIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_LookupDeveloperIdentityCommand"),
        kk4 = HA(async (A, B) => {
            let Q = NZ("MergeDeveloperIdentities"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_MergeDeveloperIdentitiesCommand"),
        _k4 = HA(async (A, B) => {
            let Q = NZ("SetIdentityPoolRoles"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_SetIdentityPoolRolesCommand"),
        xk4 = HA(async (A, B) => {
            let Q = NZ("SetPrincipalTagAttributeMap"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_SetPrincipalTagAttributeMapCommand"),
        vk4 = HA(async (A, B) => {
            let Q = NZ("TagResource"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_TagResourceCommand"),
        bk4 = HA(async (A, B) => {
            let Q = NZ("UnlinkDeveloperIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_UnlinkDeveloperIdentityCommand"),
        fk4 = HA(async (A, B) => {
            let Q = NZ("UnlinkIdentity"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_UnlinkIdentityCommand"),
        hk4 = HA(async (A, B) => {
            let Q = NZ("UntagResource"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_UntagResourceCommand"),
        gk4 = HA(async (A, B) => {
            let Q = NZ("UpdateIdentityPool"),
                Z;
            return Z = JSON.stringify(KA._json(A)), oZ(B, Q, "/", void 0, Z)
        }, "se_UpdateIdentityPoolCommand"),
        uk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_CreateIdentityPoolCommand"),
        mk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_DeleteIdentitiesCommand"),
        dk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            return await KA.collectBody(A.body, B), {
                $metadata: F8(A)
            }
        }, "de_DeleteIdentityPoolCommand"),
        ck4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = zX2(Q, B), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_DescribeIdentityCommand"),
        lk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_DescribeIdentityPoolCommand"),
        pk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = q_4(Q, B), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetCredentialsForIdentityCommand"),
        ik4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetIdCommand"),
        nk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetIdentityPoolRolesCommand"),
        ak4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetOpenIdTokenCommand"),
        sk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetOpenIdTokenForDeveloperIdentityCommand"),
        rk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_GetPrincipalTagAttributeMapCommand"),
        ok4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = L_4(Q, B), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_ListIdentitiesCommand"),
        tk4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_ListIdentityPoolsCommand"),
        ek4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_ListTagsForResourceCommand"),
        A_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_LookupDeveloperIdentityCommand"),
        B_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_MergeDeveloperIdentitiesCommand"),
        Q_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            return await KA.collectBody(A.body, B), {
                $metadata: F8(A)
            }
        }, "de_SetIdentityPoolRolesCommand"),
        Z_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_SetPrincipalTagAttributeMapCommand"),
        D_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_TagResourceCommand"),
        G_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            return await KA.collectBody(A.body, B), {
                $metadata: F8(A)
            }
        }, "de_UnlinkDeveloperIdentityCommand"),
        F_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            return await KA.collectBody(A.body, B), {
                $metadata: F8(A)
            }
        }, "de_UnlinkIdentityCommand"),
        I_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_UntagResourceCommand"),
        Y_4 = HA(async (A, B) => {
            if (A.statusCode >= 300) return rZ(A, B);
            let Q = await WG.parseJsonBody(A.body, B),
                Z = {};
            return Z = KA._json(Q), {
                $metadata: F8(A),
                ...Z
            }
        }, "de_UpdateIdentityPoolCommand"),
        rZ = HA(async (A, B) => {
            let Q = {
                    ...A,
                    body: await WG.parseJsonErrorBody(A.body, B)
                },
                Z = WG.loadRestJsonErrorCode(A, Q.body);
            switch (Z) {
                case "InternalErrorException":
                case "com.amazonaws.cognitoidentity#InternalErrorException":
                    throw await V_4(Q, B);
                case "InvalidParameterException":
                case "com.amazonaws.cognitoidentity#InvalidParameterException":
                    throw await C_4(Q, B);
                case "LimitExceededException":
                case "com.amazonaws.cognitoidentity#LimitExceededException":
                    throw await H_4(Q, B);
                case "NotAuthorizedException":
                case "com.amazonaws.cognitoidentity#NotAuthorizedException":
                    throw await z_4(Q, B);
                case "ResourceConflictException":
                case "com.amazonaws.cognitoidentity#ResourceConflictException":
                    throw await E_4(Q, B);
                case "TooManyRequestsException":
                case "com.amazonaws.cognitoidentity#TooManyRequestsException":
                    throw await w_4(Q, B);
                case "ResourceNotFoundException":
                case "com.amazonaws.cognitoidentity#ResourceNotFoundException":
                    throw await U_4(Q, B);
                case "ExternalServiceException":
                case "com.amazonaws.cognitoidentity#ExternalServiceException":
                    throw await X_4(Q, B);
                case "InvalidIdentityPoolConfigurationException":
                case "com.amazonaws.cognitoidentity#InvalidIdentityPoolConfigurationException":
                    throw await K_4(Q, B);
                case "DeveloperUserAlreadyRegisteredException":
                case "com.amazonaws.cognitoidentity#DeveloperUserAlreadyRegisteredException":
                    throw await J_4(Q, B);
                case "ConcurrentModificationException":
                case "com.amazonaws.cognitoidentity#ConcurrentModificationException":
                    throw await W_4(Q, B);
                default:
                    let D = Q.body;
                    return M_4({
                        output: A,
                        parsedBody: D,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        W_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new FX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_ConcurrentModificationExceptionRes"),
        J_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new GX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_DeveloperUserAlreadyRegisteredExceptionRes"),
        X_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new ZX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_ExternalServiceExceptionRes"),
        V_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new rJ2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_InternalErrorExceptionRes"),
        K_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new DX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_InvalidIdentityPoolConfigurationExceptionRes"),
        C_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new oJ2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_InvalidParameterExceptionRes"),
        H_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new tJ2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_LimitExceededExceptionRes"),
        z_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new eJ2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_NotAuthorizedExceptionRes"),
        E_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new AX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_ResourceConflictExceptionRes"),
        U_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new QX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_ResourceNotFoundExceptionRes"),
        w_4 = HA(async (A, B) => {
            let Q = A.body,
                Z = KA._json(Q),
                D = new BX2({
                    $metadata: F8(A),
                    ...Z
                });
            return KA.decorateServiceException(D, Q)
        }, "de_TooManyRequestsExceptionRes"),
        $_4 = HA((A, B) => {
            return KA.take(A, {
                AccessKeyId: KA.expectString,
                Expiration: HA((Q) => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "Expiration"),
                SecretKey: KA.expectString,
                SessionToken: KA.expectString
            })
        }, "de_Credentials"),
        q_4 = HA((A, B) => {
            return KA.take(A, {
                Credentials: HA((Q) => $_4(Q, B), "Credentials"),
                IdentityId: KA.expectString
            })
        }, "de_GetCredentialsForIdentityResponse"),
        N_4 = HA((A, B) => {
            return (A || []).filter((Z) => Z != null).map((Z) => {
                return zX2(Z, B)
            })
        }, "de_IdentitiesList"),
        zX2 = HA((A, B) => {
            return KA.take(A, {
                CreationDate: HA((Q) => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "CreationDate"),
                IdentityId: KA.expectString,
                LastModifiedDate: HA((Q) => KA.expectNonNull(KA.parseEpochTimestamp(KA.expectNumber(Q))), "LastModifiedDate"),
                Logins: KA._json
            })
        }, "de_IdentityDescription"),
        L_4 = HA((A, B) => {
            return KA.take(A, {
                Identities: HA((Q) => N_4(Q, B), "Identities"),
                IdentityPoolId: KA.expectString,
                NextToken: KA.expectString
            })
        }, "de_ListIdentitiesResponse"),
        F8 = HA((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        M_4 = KA.withBaseException(RC),
        oZ = HA(async (A, B, Q, Z, D) => {
            let {
                hostname: G,
                protocol: F = "https",
                port: I,
                path: Y
            } = await A.endpoint(), W = {
                protocol: F,
                hostname: G,
                port: I,
                method: "POST",
                path: Y.endsWith("/") ? Y.slice(0, -1) + Q : Y + Q,
                headers: B
            };
            if (Z !== void 0) W.hostname = Z;
            if (D !== void 0) W.body = D;
            return new WZ0.HttpRequest(W)
        }, "buildHttpRpcRequest");

    function NZ(A) {
        return {
            "content-type": "application/x-amz-json-1.1",
            "x-amz-target": `AWSCognitoIdentityService.${A}`
        }
    }
    HA(NZ, "sharedHeaders");
    var EX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "CreateIdentityPool", {}).n("CognitoIdentityClient", "CreateIdentityPoolCommand").f(void 0, void 0).ser(Ek4).de(uk4).build() {
            static {
                HA(this, "CreateIdentityPoolCommand")
            }
        },
        UX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "DeleteIdentities", {}).n("CognitoIdentityClient", "DeleteIdentitiesCommand").f(void 0, void 0).ser(Uk4).de(mk4).build() {
            static {
                HA(this, "DeleteIdentitiesCommand")
            }
        },
        wX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "DeleteIdentityPool", {}).n("CognitoIdentityClient", "DeleteIdentityPoolCommand").f(void 0, void 0).ser(wk4).de(dk4).build() {
            static {
                HA(this, "DeleteIdentityPoolCommand")
            }
        },
        $X2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "DescribeIdentity", {}).n("CognitoIdentityClient", "DescribeIdentityCommand").f(void 0, void 0).ser($k4).de(ck4).build() {
            static {
                HA(this, "DescribeIdentityCommand")
            }
        },
        qX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "DescribeIdentityPool", {}).n("CognitoIdentityClient", "DescribeIdentityPoolCommand").f(void 0, void 0).ser(qk4).de(lk4).build() {
            static {
                HA(this, "DescribeIdentityPoolCommand")
            }
        },
        NX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetCredentialsForIdentity", {}).n("CognitoIdentityClient", "GetCredentialsForIdentityCommand").f(IX2, WX2).ser(Nk4).de(pk4).build() {
            static {
                HA(this, "GetCredentialsForIdentityCommand")
            }
        },
        LX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetId", {}).n("CognitoIdentityClient", "GetIdCommand").f(JX2, void 0).ser(Lk4).de(ik4).build() {
            static {
                HA(this, "GetIdCommand")
            }
        },
        MX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetIdentityPoolRoles", {}).n("CognitoIdentityClient", "GetIdentityPoolRolesCommand").f(void 0, void 0).ser(Mk4).de(nk4).build() {
            static {
                HA(this, "GetIdentityPoolRolesCommand")
            }
        },
        RX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetOpenIdToken", {}).n("CognitoIdentityClient", "GetOpenIdTokenCommand").f(XX2, VX2).ser(Rk4).de(ak4).build() {
            static {
                HA(this, "GetOpenIdTokenCommand")
            }
        },
        OX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetOpenIdTokenForDeveloperIdentity", {}).n("CognitoIdentityClient", "GetOpenIdTokenForDeveloperIdentityCommand").f(KX2, CX2).ser(Ok4).de(sk4).build() {
            static {
                HA(this, "GetOpenIdTokenForDeveloperIdentityCommand")
            }
        },
        TX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "GetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "GetPrincipalTagAttributeMapCommand").f(void 0, void 0).ser(Tk4).de(rk4).build() {
            static {
                HA(this, "GetPrincipalTagAttributeMapCommand")
            }
        },
        PX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "ListIdentities", {}).n("CognitoIdentityClient", "ListIdentitiesCommand").f(void 0, void 0).ser(Pk4).de(ok4).build() {
            static {
                HA(this, "ListIdentitiesCommand")
            }
        },
        XZ0 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "ListIdentityPools", {}).n("CognitoIdentityClient", "ListIdentityPoolsCommand").f(void 0, void 0).ser(Sk4).de(tk4).build() {
            static {
                HA(this, "ListIdentityPoolsCommand")
            }
        },
        SX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "ListTagsForResource", {}).n("CognitoIdentityClient", "ListTagsForResourceCommand").f(void 0, void 0).ser(jk4).de(ek4).build() {
            static {
                HA(this, "ListTagsForResourceCommand")
            }
        },
        jX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "LookupDeveloperIdentity", {}).n("CognitoIdentityClient", "LookupDeveloperIdentityCommand").f(void 0, void 0).ser(yk4).de(A_4).build() {
            static {
                HA(this, "LookupDeveloperIdentityCommand")
            }
        },
        yX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "MergeDeveloperIdentities", {}).n("CognitoIdentityClient", "MergeDeveloperIdentitiesCommand").f(void 0, void 0).ser(kk4).de(B_4).build() {
            static {
                HA(this, "MergeDeveloperIdentitiesCommand")
            }
        },
        kX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "SetIdentityPoolRoles", {}).n("CognitoIdentityClient", "SetIdentityPoolRolesCommand").f(void 0, void 0).ser(_k4).de(Q_4).build() {
            static {
                HA(this, "SetIdentityPoolRolesCommand")
            }
        },
        _X2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "SetPrincipalTagAttributeMap", {}).n("CognitoIdentityClient", "SetPrincipalTagAttributeMapCommand").f(void 0, void 0).ser(xk4).de(Z_4).build() {
            static {
                HA(this, "SetPrincipalTagAttributeMapCommand")
            }
        },
        xX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "TagResource", {}).n("CognitoIdentityClient", "TagResourceCommand").f(void 0, void 0).ser(vk4).de(D_4).build() {
            static {
                HA(this, "TagResourceCommand")
            }
        },
        vX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "UnlinkDeveloperIdentity", {}).n("CognitoIdentityClient", "UnlinkDeveloperIdentityCommand").f(void 0, void 0).ser(bk4).de(G_4).build() {
            static {
                HA(this, "UnlinkDeveloperIdentityCommand")
            }
        },
        bX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "UnlinkIdentity", {}).n("CognitoIdentityClient", "UnlinkIdentityCommand").f(HX2, void 0).ser(fk4).de(F_4).build() {
            static {
                HA(this, "UnlinkIdentityCommand")
            }
        },
        fX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "UntagResource", {}).n("CognitoIdentityClient", "UntagResourceCommand").f(void 0, void 0).ser(hk4).de(I_4).build() {
            static {
                HA(this, "UntagResourceCommand")
            }
        },
        hX2 = class extends KA.Command.classBuilder().ep(aZ).m(function(A, B, Q, Z) {
            return [sZ.getSerdePlugin(Q, this.serialize, this.deserialize), qZ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSCognitoIdentityService", "UpdateIdentityPool", {}).n("CognitoIdentityClient", "UpdateIdentityPoolCommand").f(void 0, void 0).ser(gk4).de(Y_4).build() {
            static {
                HA(this, "UpdateIdentityPoolCommand")
            }
        },
        R_4 = {
            CreateIdentityPoolCommand: EX2,
            DeleteIdentitiesCommand: UX2,
            DeleteIdentityPoolCommand: wX2,
            DescribeIdentityCommand: $X2,
            DescribeIdentityPoolCommand: qX2,
            GetCredentialsForIdentityCommand: NX2,
            GetIdCommand: LX2,
            GetIdentityPoolRolesCommand: MX2,
            GetOpenIdTokenCommand: RX2,
            GetOpenIdTokenForDeveloperIdentityCommand: OX2,
            GetPrincipalTagAttributeMapCommand: TX2,
            ListIdentitiesCommand: PX2,
            ListIdentityPoolsCommand: XZ0,
            ListTagsForResourceCommand: SX2,
            LookupDeveloperIdentityCommand: jX2,
            MergeDeveloperIdentitiesCommand: yX2,
            SetIdentityPoolRolesCommand: kX2,
            SetPrincipalTagAttributeMapCommand: _X2,
            TagResourceCommand: xX2,
            UnlinkDeveloperIdentityCommand: vX2,
            UnlinkIdentityCommand: bX2,
            UntagResourceCommand: fX2,
            UpdateIdentityPoolCommand: hX2
        },
        gX2 = class extends JZ0 {
            static {
                HA(this, "CognitoIdentity")
            }
        };
    KA.createAggregatedClient(R_4, gX2);
    var O_4 = tL1.createPaginator(JZ0, XZ0, "NextToken", "NextToken", "MaxResults")
});
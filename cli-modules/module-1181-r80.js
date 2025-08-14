var r80 = E((GE5, s80) => {
    var {
        defineProperty: mN1,
        getOwnPropertyDescriptor: eH4,
        getOwnPropertyNames: Az4
    } = Object, Bz4 = Object.prototype.hasOwnProperty, F9 = (A, B) => mN1(A, "name", {
        value: B,
        configurable: !0
    }), Qz4 = (A, B) => {
        for (var Q in B) mN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, d80 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Az4(B))
                if (!Bz4.call(A, D) && D !== Q) mN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = eH4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zz4 = (A, B, Q) => (d80(A, B, "default"), Q && d80(Q, B, "default")), Dz4 = (A) => d80(mN1({}, "__esModule", {
        value: !0
    }), A), l80 = {};
    Qz4(l80, {
        AssumeRoleCommand: () => n80,
        AssumeRoleResponseFilterSensitiveLog: () => j62,
        AssumeRoleWithWebIdentityCommand: () => a80,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => f62,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => h62,
        ClientInputEndpointParameters: () => rz4.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => p80,
        ExpiredTokenException: () => y62,
        IDPCommunicationErrorException: () => g62,
        IDPRejectedClaimException: () => v62,
        InvalidIdentityTokenException: () => b62,
        MalformedPolicyDocumentException: () => k62,
        PackedPolicyTooLargeException: () => _62,
        RegionDisabledException: () => x62,
        STS: () => r62,
        STSServiceException: () => _T,
        decorateDefaultCredentialProvider: () => ez4,
        getDefaultRoleAssumer: () => Q82,
        getDefaultRoleAssumerWithWebIdentity: () => Z82
    });
    s80.exports = Dz4(l80);
    Zz4(l80, N81(), s80.exports);
    var Gz4 = m4(),
        Fz4 = P6(),
        Iz4 = y3(),
        Yz4 = m4(),
        Wz4 = L81(),
        S62 = m4(),
        Jz4 = m4(),
        _T = class A extends Jz4.ServiceException {
            static {
                F9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        p80 = F9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: S62.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        j62 = F9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: p80(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        y62 = class A extends _T {
            static {
                F9(this, "ExpiredTokenException")
            }
            name = "ExpiredTokenException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "ExpiredTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        k62 = class A extends _T {
            static {
                F9(this, "MalformedPolicyDocumentException")
            }
            name = "MalformedPolicyDocumentException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "MalformedPolicyDocumentException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _62 = class A extends _T {
            static {
                F9(this, "PackedPolicyTooLargeException")
            }
            name = "PackedPolicyTooLargeException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "PackedPolicyTooLargeException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        x62 = class A extends _T {
            static {
                F9(this, "RegionDisabledException")
            }
            name = "RegionDisabledException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "RegionDisabledException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        v62 = class A extends _T {
            static {
                F9(this, "IDPRejectedClaimException")
            }
            name = "IDPRejectedClaimException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "IDPRejectedClaimException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        b62 = class A extends _T {
            static {
                F9(this, "InvalidIdentityTokenException")
            }
            name = "InvalidIdentityTokenException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidIdentityTokenException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        f62 = F9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: S62.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        h62 = F9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: p80(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        g62 = class A extends _T {
            static {
                F9(this, "IDPCommunicationErrorException")
            }
            name = "IDPCommunicationErrorException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "IDPCommunicationErrorException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        i80 = HI(),
        Xz4 = tJ(),
        w5 = m4(),
        Vz4 = F9(async (A, B) => {
            let Q = p62,
                Z;
            return Z = s62({
                ...Lz4(A, B),
                [n62]: mz4,
                [a62]: i62
            }), l62(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        Kz4 = F9(async (A, B) => {
            let Q = p62,
                Z;
            return Z = s62({
                ...Mz4(A, B),
                [n62]: dz4,
                [a62]: i62
            }), l62(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        Cz4 = F9(async (A, B) => {
            if (A.statusCode >= 300) return u62(A, B);
            let Q = await i80.parseXmlBody(A.body, B),
                Z = {};
            return Z = yz4(Q.AssumeRoleResult, B), {
                $metadata: xT(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        Hz4 = F9(async (A, B) => {
            if (A.statusCode >= 300) return u62(A, B);
            let Q = await i80.parseXmlBody(A.body, B),
                Z = {};
            return Z = kz4(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: xT(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        u62 = F9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await i80.parseXmlErrorBody(A.body, B)
                },
                Z = cz4(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await zz4(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await $z4(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await qz4(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await Nz4(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await Ez4(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await Uz4(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await wz4(Q, B);
                default:
                    let D = Q.body;
                    return uz4({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        zz4 = F9(async (A, B) => {
            let Q = A.body,
                Z = _z4(Q.Error, B),
                D = new y62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        Ez4 = F9(async (A, B) => {
            let Q = A.body,
                Z = xz4(Q.Error, B),
                D = new g62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        Uz4 = F9(async (A, B) => {
            let Q = A.body,
                Z = vz4(Q.Error, B),
                D = new v62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        wz4 = F9(async (A, B) => {
            let Q = A.body,
                Z = bz4(Q.Error, B),
                D = new b62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        $z4 = F9(async (A, B) => {
            let Q = A.body,
                Z = fz4(Q.Error, B),
                D = new k62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        qz4 = F9(async (A, B) => {
            let Q = A.body,
                Z = hz4(Q.Error, B),
                D = new _62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        Nz4 = F9(async (A, B) => {
            let Q = A.body,
                Z = gz4(Q.Error, B),
                D = new x62({
                    $metadata: xT(A),
                    ...Z
                });
            return w5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        Lz4 = F9((A, B) => {
            let Q = {};
            if (A[Xr] != null) Q[Xr] = A[Xr];
            if (A[Vr] != null) Q[Vr] = A[Vr];
            if (A[Wr] != null) {
                let Z = m62(A[Wr], B);
                if (A[Wr]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Yr] != null) Q[Yr] = A[Yr];
            if (A[Ir] != null) Q[Ir] = A[Ir];
            if (A[b80] != null) {
                let Z = jz4(A[b80], B);
                if (A[b80]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[h80] != null) {
                let Z = Sz4(A[h80], B);
                if (A[h80]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[O80] != null) Q[O80] = A[O80];
            if (A[x80] != null) Q[x80] = A[x80];
            if (A[f80] != null) Q[f80] = A[f80];
            if (A[kT] != null) Q[kT] = A[kT];
            if (A[S80] != null) {
                let Z = Tz4(A[S80], B);
                if (A[S80]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        Mz4 = F9((A, B) => {
            let Q = {};
            if (A[Xr] != null) Q[Xr] = A[Xr];
            if (A[Vr] != null) Q[Vr] = A[Vr];
            if (A[u80] != null) Q[u80] = A[u80];
            if (A[j80] != null) Q[j80] = A[j80];
            if (A[Wr] != null) {
                let Z = m62(A[Wr], B);
                if (A[Wr]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Yr] != null) Q[Yr] = A[Yr];
            if (A[Ir] != null) Q[Ir] = A[Ir];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        m62 = F9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Rz4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        Rz4 = F9((A, B) => {
            let Q = {};
            if (A[m80] != null) Q[m80] = A[m80];
            return Q
        }, "se_PolicyDescriptorType"),
        Oz4 = F9((A, B) => {
            let Q = {};
            if (A[P80] != null) Q[P80] = A[P80];
            if (A[M80] != null) Q[M80] = A[M80];
            return Q
        }, "se_ProvidedContext"),
        Tz4 = F9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Oz4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        Pz4 = F9((A, B) => {
            let Q = {};
            if (A[T80] != null) Q[T80] = A[T80];
            if (A[g80] != null) Q[g80] = A[g80];
            return Q
        }, "se_Tag"),
        Sz4 = F9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        jz4 = F9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Pz4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        d62 = F9((A, B) => {
            let Q = {};
            if (A[q80] != null) Q[q80] = w5.expectString(A[q80]);
            if (A[N80] != null) Q[N80] = w5.expectString(A[N80]);
            return Q
        }, "de_AssumedRoleUser"),
        yz4 = F9((A, B) => {
            let Q = {};
            if (A[Fr] != null) Q[Fr] = c62(A[Fr], B);
            if (A[Gr] != null) Q[Gr] = d62(A[Gr], B);
            if (A[Jr] != null) Q[Jr] = w5.strictParseInt32(A[Jr]);
            if (A[kT] != null) Q[kT] = w5.expectString(A[kT]);
            return Q
        }, "de_AssumeRoleResponse"),
        kz4 = F9((A, B) => {
            let Q = {};
            if (A[Fr] != null) Q[Fr] = c62(A[Fr], B);
            if (A[_80] != null) Q[_80] = w5.expectString(A[_80]);
            if (A[Gr] != null) Q[Gr] = d62(A[Gr], B);
            if (A[Jr] != null) Q[Jr] = w5.strictParseInt32(A[Jr]);
            if (A[y80] != null) Q[y80] = w5.expectString(A[y80]);
            if (A[L80] != null) Q[L80] = w5.expectString(A[L80]);
            if (A[kT] != null) Q[kT] = w5.expectString(A[kT]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        c62 = F9((A, B) => {
            let Q = {};
            if (A[$80] != null) Q[$80] = w5.expectString(A[$80]);
            if (A[k80] != null) Q[k80] = w5.expectString(A[k80]);
            if (A[v80] != null) Q[v80] = w5.expectString(A[v80]);
            if (A[R80] != null) Q[R80] = w5.expectNonNull(w5.parseRfc3339DateTimeWithOffset(A[R80]));
            return Q
        }, "de_Credentials"),
        _z4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_ExpiredTokenException"),
        xz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        vz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_IDPRejectedClaimException"),
        bz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        fz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        hz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        gz4 = F9((A, B) => {
            let Q = {};
            if (A[FG] != null) Q[FG] = w5.expectString(A[FG]);
            return Q
        }, "de_RegionDisabledException"),
        xT = F9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        uz4 = w5.withBaseException(_T),
        l62 = F9(async (A, B, Q, Z, D) => {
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
            return new Xz4.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        p62 = {
            "content-type": "application/x-www-form-urlencoded"
        },
        i62 = "2011-06-15",
        n62 = "Action",
        $80 = "AccessKeyId",
        mz4 = "AssumeRole",
        q80 = "AssumedRoleId",
        Gr = "AssumedRoleUser",
        dz4 = "AssumeRoleWithWebIdentity",
        N80 = "Arn",
        L80 = "Audience",
        Fr = "Credentials",
        M80 = "ContextAssertion",
        Ir = "DurationSeconds",
        R80 = "Expiration",
        O80 = "ExternalId",
        T80 = "Key",
        Yr = "Policy",
        Wr = "PolicyArns",
        P80 = "ProviderArn",
        S80 = "ProvidedContexts",
        j80 = "ProviderId",
        Jr = "PackedPolicySize",
        y80 = "Provider",
        Xr = "RoleArn",
        Vr = "RoleSessionName",
        k80 = "SecretAccessKey",
        _80 = "SubjectFromWebIdentityToken",
        kT = "SourceIdentity",
        x80 = "SerialNumber",
        v80 = "SessionToken",
        b80 = "Tags",
        f80 = "TokenCode",
        h80 = "TransitiveTagKeys",
        a62 = "Version",
        g80 = "Value",
        u80 = "WebIdentityToken",
        m80 = "arn",
        FG = "message",
        s62 = F9((A) => Object.entries(A).map(([B, Q]) => w5.extendedEncodeURIComponent(B) + "=" + w5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        cz4 = F9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        n80 = class extends Yz4.Command.classBuilder().ep(Wz4.commonParams).m(function(A, B, Q, Z) {
            return [Iz4.getSerdePlugin(Q, this.serialize, this.deserialize), Fz4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, j62).ser(Vz4).de(Cz4).build() {
            static {
                F9(this, "AssumeRoleCommand")
            }
        },
        lz4 = P6(),
        pz4 = y3(),
        iz4 = m4(),
        nz4 = L81(),
        a80 = class extends iz4.Command.classBuilder().ep(nz4.commonParams).m(function(A, B, Q, Z) {
            return [pz4.getSerdePlugin(Q, this.serialize, this.deserialize), lz4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(f62, h62).ser(Kz4).de(Hz4).build() {
            static {
                F9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        az4 = N81(),
        sz4 = {
            AssumeRoleCommand: n80,
            AssumeRoleWithWebIdentityCommand: a80
        },
        r62 = class extends az4.STSClient {
            static {
                F9(this, "STS")
            }
        };
    Gz4.createAggregatedClient(sz4, r62);
    var rz4 = L81(),
        c80 = hz(),
        P62 = "us-east-1",
        o62 = F9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        t62 = F9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${P62} (STS default)`), Z ?? D ?? P62
        }, "resolveRegion"),
        oz4 = F9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await t62(X, A?.parentClientConfig?.region, K), H = !e62(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: F9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new n80(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = o62(I),
                    W = {
                        accessKeyId: F.AccessKeyId,
                        secretAccessKey: F.SecretAccessKey,
                        sessionToken: F.SessionToken,
                        expiration: F.Expiration,
                        ...F.CredentialScope && {
                            credentialScope: F.CredentialScope
                        },
                        ...Y && {
                            accountId: Y
                        }
                    };
                return c80.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        tz4 = F9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await t62(W, A?.parentClientConfig?.region, X), K = !e62(J);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        region: V,
                        requestHandler: K ? J : void 0,
                        logger: Y
                    })
                }
                let {
                    Credentials: D,
                    AssumedRoleUser: G
                } = await Q.send(new a80(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = o62(G),
                    I = {
                        accessKeyId: D.AccessKeyId,
                        secretAccessKey: D.SecretAccessKey,
                        sessionToken: D.SessionToken,
                        expiration: D.Expiration,
                        ...D.CredentialScope && {
                            credentialScope: D.CredentialScope
                        },
                        ...F && {
                            accountId: F
                        }
                    };
                if (F) c80.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return c80.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        e62 = F9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        A82 = N81(),
        B82 = F9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    F9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        Q82 = F9((A = {}, B) => oz4(A, B82(A82.STSClient, B)), "getDefaultRoleAssumer"),
        Z82 = F9((A = {}, B) => tz4(A, B82(A82.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        ez4 = F9((A) => (B) => A({
            roleAssumer: Q82(B),
            roleAssumerWithWebIdentity: Z82(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
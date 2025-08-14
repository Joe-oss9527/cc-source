var M10 = E((EQ5, L10) => {
    var {
        defineProperty: RE1,
        getOwnPropertyDescriptor: p$Q,
        getOwnPropertyNames: i$Q
    } = Object, n$Q = Object.prototype.hasOwnProperty, G9 = (A, B) => RE1(A, "name", {
        value: B,
        configurable: !0
    }), a$Q = (A, B) => {
        for (var Q in B) RE1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, z10 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of i$Q(B))
                if (!n$Q.call(A, D) && D !== Q) RE1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = p$Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, s$Q = (A, B, Q) => (z10(A, B, "default"), Q && z10(Q, B, "default")), r$Q = (A) => z10(RE1({}, "__esModule", {
        value: !0
    }), A), U10 = {};
    a$Q(U10, {
        AssumeRoleCommand: () => q10,
        AssumeRoleResponseFilterSensitiveLog: () => INA,
        AssumeRoleWithWebIdentityCommand: () => N10,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => CNA,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => HNA,
        ClientInputEndpointParameters: () => dqQ.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => w10,
        ExpiredTokenException: () => YNA,
        IDPCommunicationErrorException: () => zNA,
        IDPRejectedClaimException: () => VNA,
        InvalidIdentityTokenException: () => KNA,
        MalformedPolicyDocumentException: () => WNA,
        PackedPolicyTooLargeException: () => JNA,
        RegionDisabledException: () => XNA,
        STS: () => TNA,
        STSServiceException: () => pO,
        decorateDefaultCredentialProvider: () => pqQ,
        getDefaultRoleAssumer: () => _NA,
        getDefaultRoleAssumerWithWebIdentity: () => xNA
    });
    L10.exports = r$Q(U10);
    s$Q(U10, MQ1(), L10.exports);
    var o$Q = KD(),
        t$Q = P6(),
        e$Q = y3(),
        AqQ = KD(),
        BqQ = RQ1(),
        FNA = KD(),
        QqQ = KD(),
        pO = class A extends QqQ.ServiceException {
            static {
                G9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        w10 = G9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: FNA.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        INA = G9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: w10(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        YNA = class A extends pO {
            static {
                G9(this, "ExpiredTokenException")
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
        WNA = class A extends pO {
            static {
                G9(this, "MalformedPolicyDocumentException")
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
        JNA = class A extends pO {
            static {
                G9(this, "PackedPolicyTooLargeException")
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
        XNA = class A extends pO {
            static {
                G9(this, "RegionDisabledException")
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
        VNA = class A extends pO {
            static {
                G9(this, "IDPRejectedClaimException")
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
        KNA = class A extends pO {
            static {
                G9(this, "InvalidIdentityTokenException")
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
        CNA = G9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: FNA.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        HNA = G9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: w10(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        zNA = class A extends pO {
            static {
                G9(this, "IDPCommunicationErrorException")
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
        $10 = WI(),
        ZqQ = wE1(),
        z5 = KD(),
        DqQ = G9(async (A, B) => {
            let Q = NNA,
                Z;
            return Z = ONA({
                ...HqQ(A, B),
                [MNA]: _qQ,
                [RNA]: LNA
            }), qNA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        GqQ = G9(async (A, B) => {
            let Q = NNA,
                Z;
            return Z = ONA({
                ...zqQ(A, B),
                [MNA]: xqQ,
                [RNA]: LNA
            }), qNA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        FqQ = G9(async (A, B) => {
            if (A.statusCode >= 300) return ENA(A, B);
            let Q = await $10.parseXmlBody(A.body, B),
                Z = {};
            return Z = LqQ(Q.AssumeRoleResult, B), {
                $metadata: iO(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        IqQ = G9(async (A, B) => {
            if (A.statusCode >= 300) return ENA(A, B);
            let Q = await $10.parseXmlBody(A.body, B),
                Z = {};
            return Z = MqQ(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: iO(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        ENA = G9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await $10.parseXmlErrorBody(A.body, B)
                },
                Z = vqQ(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await YqQ(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await VqQ(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await KqQ(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await CqQ(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await WqQ(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await JqQ(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await XqQ(Q, B);
                default:
                    let D = Q.body;
                    return kqQ({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        YqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = RqQ(Q.Error, B),
                D = new YNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        WqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = OqQ(Q.Error, B),
                D = new zNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        JqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = TqQ(Q.Error, B),
                D = new VNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        XqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = PqQ(Q.Error, B),
                D = new KNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        VqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = SqQ(Q.Error, B),
                D = new WNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        KqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = jqQ(Q.Error, B),
                D = new JNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        CqQ = G9(async (A, B) => {
            let Q = A.body,
                Z = yqQ(Q.Error, B),
                D = new XNA({
                    $metadata: iO(A),
                    ...Z
                });
            return z5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        HqQ = G9((A, B) => {
            let Q = {};
            if (A[Dn] != null) Q[Dn] = A[Dn];
            if (A[Gn] != null) Q[Gn] = A[Gn];
            if (A[Qn] != null) {
                let Z = UNA(A[Qn], B);
                if (A[Qn]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Bn] != null) Q[Bn] = A[Bn];
            if (A[An] != null) Q[An] = A[An];
            if (A[J10] != null) {
                let Z = NqQ(A[J10], B);
                if (A[J10]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[V10] != null) {
                let Z = qqQ(A[V10], B);
                if (A[V10]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[A10] != null) Q[A10] = A[A10];
            if (A[Y10] != null) Q[Y10] = A[Y10];
            if (A[X10] != null) Q[X10] = A[X10];
            if (A[lO] != null) Q[lO] = A[lO];
            if (A[Z10] != null) {
                let Z = wqQ(A[Z10], B);
                if (A[Z10]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        zqQ = G9((A, B) => {
            let Q = {};
            if (A[Dn] != null) Q[Dn] = A[Dn];
            if (A[Gn] != null) Q[Gn] = A[Gn];
            if (A[C10] != null) Q[C10] = A[C10];
            if (A[D10] != null) Q[D10] = A[D10];
            if (A[Qn] != null) {
                let Z = UNA(A[Qn], B);
                if (A[Qn]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Bn] != null) Q[Bn] = A[Bn];
            if (A[An] != null) Q[An] = A[An];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        UNA = G9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = EqQ(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        EqQ = G9((A, B) => {
            let Q = {};
            if (A[H10] != null) Q[H10] = A[H10];
            return Q
        }, "se_PolicyDescriptorType"),
        UqQ = G9((A, B) => {
            let Q = {};
            if (A[Q10] != null) Q[Q10] = A[Q10];
            if (A[te1] != null) Q[te1] = A[te1];
            return Q
        }, "se_ProvidedContext"),
        wqQ = G9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = UqQ(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        $qQ = G9((A, B) => {
            let Q = {};
            if (A[B10] != null) Q[B10] = A[B10];
            if (A[K10] != null) Q[K10] = A[K10];
            return Q
        }, "se_Tag"),
        qqQ = G9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        NqQ = G9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = $qQ(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        wNA = G9((A, B) => {
            let Q = {};
            if (A[se1] != null) Q[se1] = z5.expectString(A[se1]);
            if (A[re1] != null) Q[re1] = z5.expectString(A[re1]);
            return Q
        }, "de_AssumedRoleUser"),
        LqQ = G9((A, B) => {
            let Q = {};
            if (A[ei] != null) Q[ei] = $NA(A[ei], B);
            if (A[ti] != null) Q[ti] = wNA(A[ti], B);
            if (A[Zn] != null) Q[Zn] = z5.strictParseInt32(A[Zn]);
            if (A[lO] != null) Q[lO] = z5.expectString(A[lO]);
            return Q
        }, "de_AssumeRoleResponse"),
        MqQ = G9((A, B) => {
            let Q = {};
            if (A[ei] != null) Q[ei] = $NA(A[ei], B);
            if (A[I10] != null) Q[I10] = z5.expectString(A[I10]);
            if (A[ti] != null) Q[ti] = wNA(A[ti], B);
            if (A[Zn] != null) Q[Zn] = z5.strictParseInt32(A[Zn]);
            if (A[G10] != null) Q[G10] = z5.expectString(A[G10]);
            if (A[oe1] != null) Q[oe1] = z5.expectString(A[oe1]);
            if (A[lO] != null) Q[lO] = z5.expectString(A[lO]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        $NA = G9((A, B) => {
            let Q = {};
            if (A[ae1] != null) Q[ae1] = z5.expectString(A[ae1]);
            if (A[F10] != null) Q[F10] = z5.expectString(A[F10]);
            if (A[W10] != null) Q[W10] = z5.expectString(A[W10]);
            if (A[ee1] != null) Q[ee1] = z5.expectNonNull(z5.parseRfc3339DateTimeWithOffset(A[ee1]));
            return Q
        }, "de_Credentials"),
        RqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_ExpiredTokenException"),
        OqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        TqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_IDPRejectedClaimException"),
        PqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        SqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        jqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        yqQ = G9((A, B) => {
            let Q = {};
            if (A[rD] != null) Q[rD] = z5.expectString(A[rD]);
            return Q
        }, "de_RegionDisabledException"),
        iO = G9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        kqQ = z5.withBaseException(pO),
        qNA = G9(async (A, B, Q, Z, D) => {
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
            return new ZqQ.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        NNA = {
            "content-type": "application/x-www-form-urlencoded"
        },
        LNA = "2011-06-15",
        MNA = "Action",
        ae1 = "AccessKeyId",
        _qQ = "AssumeRole",
        se1 = "AssumedRoleId",
        ti = "AssumedRoleUser",
        xqQ = "AssumeRoleWithWebIdentity",
        re1 = "Arn",
        oe1 = "Audience",
        ei = "Credentials",
        te1 = "ContextAssertion",
        An = "DurationSeconds",
        ee1 = "Expiration",
        A10 = "ExternalId",
        B10 = "Key",
        Bn = "Policy",
        Qn = "PolicyArns",
        Q10 = "ProviderArn",
        Z10 = "ProvidedContexts",
        D10 = "ProviderId",
        Zn = "PackedPolicySize",
        G10 = "Provider",
        Dn = "RoleArn",
        Gn = "RoleSessionName",
        F10 = "SecretAccessKey",
        I10 = "SubjectFromWebIdentityToken",
        lO = "SourceIdentity",
        Y10 = "SerialNumber",
        W10 = "SessionToken",
        J10 = "Tags",
        X10 = "TokenCode",
        V10 = "TransitiveTagKeys",
        RNA = "Version",
        K10 = "Value",
        C10 = "WebIdentityToken",
        H10 = "arn",
        rD = "message",
        ONA = G9((A) => Object.entries(A).map(([B, Q]) => z5.extendedEncodeURIComponent(B) + "=" + z5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        vqQ = G9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        q10 = class extends AqQ.Command.classBuilder().ep(BqQ.commonParams).m(function(A, B, Q, Z) {
            return [e$Q.getSerdePlugin(Q, this.serialize, this.deserialize), t$Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, INA).ser(DqQ).de(FqQ).build() {
            static {
                G9(this, "AssumeRoleCommand")
            }
        },
        bqQ = P6(),
        fqQ = y3(),
        hqQ = KD(),
        gqQ = RQ1(),
        N10 = class extends hqQ.Command.classBuilder().ep(gqQ.commonParams).m(function(A, B, Q, Z) {
            return [fqQ.getSerdePlugin(Q, this.serialize, this.deserialize), bqQ.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(CNA, HNA).ser(GqQ).de(IqQ).build() {
            static {
                G9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        uqQ = MQ1(),
        mqQ = {
            AssumeRoleCommand: q10,
            AssumeRoleWithWebIdentityCommand: N10
        },
        TNA = class extends uqQ.STSClient {
            static {
                G9(this, "STS")
            }
        };
    o$Q.createAggregatedClient(mqQ, TNA);
    var dqQ = RQ1(),
        E10 = jN(),
        GNA = "us-east-1",
        PNA = G9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        SNA = G9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${GNA} (STS default)`), Z ?? D ?? GNA
        }, "resolveRegion"),
        cqQ = G9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await SNA(X, A?.parentClientConfig?.region, K), H = !jNA(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: G9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new q10(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = PNA(I),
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
                return E10.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        lqQ = G9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await SNA(W, A?.parentClientConfig?.region, X), K = !jNA(J);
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
                } = await Q.send(new N10(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = PNA(G),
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
                if (F) E10.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return E10.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        jNA = G9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        yNA = MQ1(),
        kNA = G9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    G9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        _NA = G9((A = {}, B) => cqQ(A, kNA(yNA.STSClient, B)), "getDefaultRoleAssumer"),
        xNA = G9((A = {}, B) => lqQ(A, kNA(yNA.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        pqQ = G9((A) => (B) => A({
            roleAssumer: _NA(B),
            roleAssumerWithWebIdentity: xNA(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
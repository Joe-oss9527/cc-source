var s70 = E((qw5, a70) => {
    var {
        defineProperty: nL1,
        getOwnPropertyDescriptor: OS4,
        getOwnPropertyNames: TS4
    } = Object, PS4 = Object.prototype.hasOwnProperty, I9 = (A, B) => nL1(A, "name", {
        value: B,
        configurable: !0
    }), SS4 = (A, B) => {
        for (var Q in B) nL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, m70 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of TS4(B))
                if (!PS4.call(A, D) && D !== Q) nL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = OS4(B, D)) || Z.enumerable
                })
        }
        return A
    }, jS4 = (A, B, Q) => (m70(A, B, "default"), Q && m70(Q, B, "default")), yS4 = (A) => m70(nL1({}, "__esModule", {
        value: !0
    }), A), c70 = {};
    SS4(c70, {
        AssumeRoleCommand: () => i70,
        AssumeRoleResponseFilterSensitiveLog: () => KW2,
        AssumeRoleWithWebIdentityCommand: () => n70,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => $W2,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => qW2,
        ClientInputEndpointParameters: () => Lj4.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => l70,
        ExpiredTokenException: () => CW2,
        IDPCommunicationErrorException: () => NW2,
        IDPRejectedClaimException: () => UW2,
        InvalidIdentityTokenException: () => wW2,
        MalformedPolicyDocumentException: () => HW2,
        PackedPolicyTooLargeException: () => zW2,
        RegionDisabledException: () => EW2,
        STS: () => _W2,
        STSServiceException: () => eT,
        decorateDefaultCredentialProvider: () => Oj4,
        getDefaultRoleAssumer: () => gW2,
        getDefaultRoleAssumerWithWebIdentity: () => uW2
    });
    a70.exports = yS4(c70);
    jS4(c70, l81(), a70.exports);
    var kS4 = E6(),
        _S4 = P6(),
        xS4 = y3(),
        vS4 = E6(),
        bS4 = p81(),
        VW2 = E6(),
        fS4 = E6(),
        eT = class A extends fS4.ServiceException {
            static {
                I9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        l70 = I9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: VW2.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        KW2 = I9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: l70(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        CW2 = class A extends eT {
            static {
                I9(this, "ExpiredTokenException")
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
        HW2 = class A extends eT {
            static {
                I9(this, "MalformedPolicyDocumentException")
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
        zW2 = class A extends eT {
            static {
                I9(this, "PackedPolicyTooLargeException")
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
        EW2 = class A extends eT {
            static {
                I9(this, "RegionDisabledException")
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
        UW2 = class A extends eT {
            static {
                I9(this, "IDPRejectedClaimException")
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
        wW2 = class A extends eT {
            static {
                I9(this, "InvalidIdentityTokenException")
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
        $W2 = I9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: VW2.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        qW2 = I9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: l70(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        NW2 = class A extends eT {
            static {
                I9(this, "IDPCommunicationErrorException")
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
        p70 = UI(),
        hS4 = xV(),
        $5 = E6(),
        gS4 = I9(async (A, B) => {
            let Q = PW2,
                Z;
            return Z = kW2({
                ...rS4(A, B),
                [jW2]: Cj4,
                [yW2]: SW2
            }), TW2(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        uS4 = I9(async (A, B) => {
            let Q = PW2,
                Z;
            return Z = kW2({
                ...oS4(A, B),
                [jW2]: Hj4,
                [yW2]: SW2
            }), TW2(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        mS4 = I9(async (A, B) => {
            if (A.statusCode >= 300) return LW2(A, B);
            let Q = await p70.parseXmlBody(A.body, B),
                Z = {};
            return Z = Dj4(Q.AssumeRoleResult, B), {
                $metadata: AP(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        dS4 = I9(async (A, B) => {
            if (A.statusCode >= 300) return LW2(A, B);
            let Q = await p70.parseXmlBody(A.body, B),
                Z = {};
            return Z = Gj4(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: AP(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        LW2 = I9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await p70.parseXmlErrorBody(A.body, B)
                },
                Z = zj4(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await cS4(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await nS4(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await aS4(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await sS4(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await lS4(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await pS4(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await iS4(Q, B);
                default:
                    let D = Q.body;
                    return Kj4({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        cS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Fj4(Q.Error, B),
                D = new CW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        lS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Ij4(Q.Error, B),
                D = new NW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        pS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Yj4(Q.Error, B),
                D = new UW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        iS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Wj4(Q.Error, B),
                D = new wW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        nS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Jj4(Q.Error, B),
                D = new HW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        aS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Xj4(Q.Error, B),
                D = new zW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        sS4 = I9(async (A, B) => {
            let Q = A.body,
                Z = Vj4(Q.Error, B),
                D = new EW2({
                    $metadata: AP(A),
                    ...Z
                });
            return $5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        rS4 = I9((A, B) => {
            let Q = {};
            if (A[nr] != null) Q[nr] = A[nr];
            if (A[ar] != null) Q[ar] = A[ar];
            if (A[pr] != null) {
                let Z = MW2(A[pr], B);
                if (A[pr]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[lr] != null) Q[lr] = A[lr];
            if (A[cr] != null) Q[cr] = A[cr];
            if (A[v70] != null) {
                let Z = Zj4(A[v70], B);
                if (A[v70]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[f70] != null) {
                let Z = Qj4(A[f70], B);
                if (A[f70]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[R70] != null) Q[R70] = A[R70];
            if (A[_70] != null) Q[_70] = A[_70];
            if (A[b70] != null) Q[b70] = A[b70];
            if (A[tT] != null) Q[tT] = A[tT];
            if (A[P70] != null) {
                let Z = Aj4(A[P70], B);
                if (A[P70]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        oS4 = I9((A, B) => {
            let Q = {};
            if (A[nr] != null) Q[nr] = A[nr];
            if (A[ar] != null) Q[ar] = A[ar];
            if (A[g70] != null) Q[g70] = A[g70];
            if (A[S70] != null) Q[S70] = A[S70];
            if (A[pr] != null) {
                let Z = MW2(A[pr], B);
                if (A[pr]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[lr] != null) Q[lr] = A[lr];
            if (A[cr] != null) Q[cr] = A[cr];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        MW2 = I9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = tS4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        tS4 = I9((A, B) => {
            let Q = {};
            if (A[u70] != null) Q[u70] = A[u70];
            return Q
        }, "se_PolicyDescriptorType"),
        eS4 = I9((A, B) => {
            let Q = {};
            if (A[T70] != null) Q[T70] = A[T70];
            if (A[L70] != null) Q[L70] = A[L70];
            return Q
        }, "se_ProvidedContext"),
        Aj4 = I9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = eS4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        Bj4 = I9((A, B) => {
            let Q = {};
            if (A[O70] != null) Q[O70] = A[O70];
            if (A[h70] != null) Q[h70] = A[h70];
            return Q
        }, "se_Tag"),
        Qj4 = I9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        Zj4 = I9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Bj4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        RW2 = I9((A, B) => {
            let Q = {};
            if (A[$70] != null) Q[$70] = $5.expectString(A[$70]);
            if (A[q70] != null) Q[q70] = $5.expectString(A[q70]);
            return Q
        }, "de_AssumedRoleUser"),
        Dj4 = I9((A, B) => {
            let Q = {};
            if (A[dr] != null) Q[dr] = OW2(A[dr], B);
            if (A[mr] != null) Q[mr] = RW2(A[mr], B);
            if (A[ir] != null) Q[ir] = $5.strictParseInt32(A[ir]);
            if (A[tT] != null) Q[tT] = $5.expectString(A[tT]);
            return Q
        }, "de_AssumeRoleResponse"),
        Gj4 = I9((A, B) => {
            let Q = {};
            if (A[dr] != null) Q[dr] = OW2(A[dr], B);
            if (A[k70] != null) Q[k70] = $5.expectString(A[k70]);
            if (A[mr] != null) Q[mr] = RW2(A[mr], B);
            if (A[ir] != null) Q[ir] = $5.strictParseInt32(A[ir]);
            if (A[j70] != null) Q[j70] = $5.expectString(A[j70]);
            if (A[N70] != null) Q[N70] = $5.expectString(A[N70]);
            if (A[tT] != null) Q[tT] = $5.expectString(A[tT]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        OW2 = I9((A, B) => {
            let Q = {};
            if (A[w70] != null) Q[w70] = $5.expectString(A[w70]);
            if (A[y70] != null) Q[y70] = $5.expectString(A[y70]);
            if (A[x70] != null) Q[x70] = $5.expectString(A[x70]);
            if (A[M70] != null) Q[M70] = $5.expectNonNull($5.parseRfc3339DateTimeWithOffset(A[M70]));
            return Q
        }, "de_Credentials"),
        Fj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_ExpiredTokenException"),
        Ij4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        Yj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_IDPRejectedClaimException"),
        Wj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        Jj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        Xj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        Vj4 = I9((A, B) => {
            let Q = {};
            if (A[YG] != null) Q[YG] = $5.expectString(A[YG]);
            return Q
        }, "de_RegionDisabledException"),
        AP = I9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        Kj4 = $5.withBaseException(eT),
        TW2 = I9(async (A, B, Q, Z, D) => {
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
            return new hS4.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        PW2 = {
            "content-type": "application/x-www-form-urlencoded"
        },
        SW2 = "2011-06-15",
        jW2 = "Action",
        w70 = "AccessKeyId",
        Cj4 = "AssumeRole",
        $70 = "AssumedRoleId",
        mr = "AssumedRoleUser",
        Hj4 = "AssumeRoleWithWebIdentity",
        q70 = "Arn",
        N70 = "Audience",
        dr = "Credentials",
        L70 = "ContextAssertion",
        cr = "DurationSeconds",
        M70 = "Expiration",
        R70 = "ExternalId",
        O70 = "Key",
        lr = "Policy",
        pr = "PolicyArns",
        T70 = "ProviderArn",
        P70 = "ProvidedContexts",
        S70 = "ProviderId",
        ir = "PackedPolicySize",
        j70 = "Provider",
        nr = "RoleArn",
        ar = "RoleSessionName",
        y70 = "SecretAccessKey",
        k70 = "SubjectFromWebIdentityToken",
        tT = "SourceIdentity",
        _70 = "SerialNumber",
        x70 = "SessionToken",
        v70 = "Tags",
        b70 = "TokenCode",
        f70 = "TransitiveTagKeys",
        yW2 = "Version",
        h70 = "Value",
        g70 = "WebIdentityToken",
        u70 = "arn",
        YG = "message",
        kW2 = I9((A) => Object.entries(A).map(([B, Q]) => $5.extendedEncodeURIComponent(B) + "=" + $5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        zj4 = I9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        i70 = class extends vS4.Command.classBuilder().ep(bS4.commonParams).m(function(A, B, Q, Z) {
            return [xS4.getSerdePlugin(Q, this.serialize, this.deserialize), _S4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, KW2).ser(gS4).de(mS4).build() {
            static {
                I9(this, "AssumeRoleCommand")
            }
        },
        Ej4 = P6(),
        Uj4 = y3(),
        wj4 = E6(),
        $j4 = p81(),
        n70 = class extends wj4.Command.classBuilder().ep($j4.commonParams).m(function(A, B, Q, Z) {
            return [Uj4.getSerdePlugin(Q, this.serialize, this.deserialize), Ej4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f($W2, qW2).ser(uS4).de(dS4).build() {
            static {
                I9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        qj4 = l81(),
        Nj4 = {
            AssumeRoleCommand: i70,
            AssumeRoleWithWebIdentityCommand: n70
        },
        _W2 = class extends qj4.STSClient {
            static {
                I9(this, "STS")
            }
        };
    kS4.createAggregatedClient(Nj4, _W2);
    var Lj4 = p81(),
        d70 = aw(),
        XW2 = "us-east-1",
        xW2 = I9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        vW2 = I9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${XW2} (STS default)`), Z ?? D ?? XW2
        }, "resolveRegion"),
        Mj4 = I9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await vW2(X, A?.parentClientConfig?.region, K), H = !bW2(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: I9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new i70(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = xW2(I),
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
                return d70.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        Rj4 = I9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await vW2(W, A?.parentClientConfig?.region, X), K = !bW2(J);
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
                } = await Q.send(new n70(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = xW2(G),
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
                if (F) d70.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return d70.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        bW2 = I9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        fW2 = l81(),
        hW2 = I9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    I9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        gW2 = I9((A = {}, B) => Mj4(A, hW2(fW2.STSClient, B)), "getDefaultRoleAssumer"),
        uW2 = I9((A = {}, B) => Rj4(A, hW2(fW2.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        Oj4 = I9((A) => (B) => A({
            roleAssumer: gW2(B),
            roleAssumerWithWebIdentity: uW2(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
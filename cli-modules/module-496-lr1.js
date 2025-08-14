var lr1 = E((qA5, cr1) => {
    var {
        defineProperty: SH1,
        getOwnPropertyDescriptor: aQQ,
        getOwnPropertyNames: sQQ
    } = Object, rQQ = Object.prototype.hasOwnProperty, D9 = (A, B) => SH1(A, "name", {
        value: B,
        configurable: !0
    }), oQQ = (A, B) => {
        for (var Q in B) SH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, br1 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of sQQ(B))
                if (!rQQ.call(A, D) && D !== Q) SH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = aQQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, tQQ = (A, B, Q) => (br1(A, B, "default"), Q && br1(Q, B, "default")), eQQ = (A) => br1(SH1({}, "__esModule", {
        value: !0
    }), A), hr1 = {};
    oQQ(hr1, {
        AssumeRoleCommand: () => mr1,
        AssumeRoleResponseFilterSensitiveLog: () => PGA,
        AssumeRoleWithWebIdentityCommand: () => dr1,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => vGA,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => bGA,
        ClientInputEndpointParameters: () => p4Q.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => gr1,
        ExpiredTokenException: () => SGA,
        IDPCommunicationErrorException: () => fGA,
        IDPRejectedClaimException: () => _GA,
        InvalidIdentityTokenException: () => xGA,
        MalformedPolicyDocumentException: () => jGA,
        PackedPolicyTooLargeException: () => yGA,
        RegionDisabledException: () => kGA,
        STS: () => aGA,
        STSServiceException: () => hO,
        decorateDefaultCredentialProvider: () => a4Q,
        getDefaultRoleAssumer: () => AFA,
        getDefaultRoleAssumerWithWebIdentity: () => BFA
    });
    cr1.exports = eQQ(hr1);
    tQQ(hr1, g91(), cr1.exports);
    var A4Q = C6(),
        B4Q = P6(),
        Q4Q = y3(),
        Z4Q = C6(),
        D4Q = u91(),
        TGA = C6(),
        G4Q = C6(),
        hO = class A extends G4Q.ServiceException {
            static {
                D9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        gr1 = D9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: TGA.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        PGA = D9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: gr1(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        SGA = class A extends hO {
            static {
                D9(this, "ExpiredTokenException")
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
        jGA = class A extends hO {
            static {
                D9(this, "MalformedPolicyDocumentException")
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
        yGA = class A extends hO {
            static {
                D9(this, "PackedPolicyTooLargeException")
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
        kGA = class A extends hO {
            static {
                D9(this, "RegionDisabledException")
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
        _GA = class A extends hO {
            static {
                D9(this, "IDPRejectedClaimException")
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
        xGA = class A extends hO {
            static {
                D9(this, "InvalidIdentityTokenException")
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
        vGA = D9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: TGA.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        bGA = D9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: gr1(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        fGA = class A extends hO {
            static {
                D9(this, "IDPCommunicationErrorException")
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
        ur1 = YI(),
        F4Q = VV(),
        H5 = C6(),
        I4Q = D9(async (A, B) => {
            let Q = cGA,
                Z;
            return Z = nGA({
                ...U4Q(A, B),
                [pGA]: b4Q,
                [iGA]: lGA
            }), dGA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        Y4Q = D9(async (A, B) => {
            let Q = cGA,
                Z;
            return Z = nGA({
                ...w4Q(A, B),
                [pGA]: f4Q,
                [iGA]: lGA
            }), dGA(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        W4Q = D9(async (A, B) => {
            if (A.statusCode >= 300) return hGA(A, B);
            let Q = await ur1.parseXmlBody(A.body, B),
                Z = {};
            return Z = O4Q(Q.AssumeRoleResult, B), {
                $metadata: gO(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        J4Q = D9(async (A, B) => {
            if (A.statusCode >= 300) return hGA(A, B);
            let Q = await ur1.parseXmlBody(A.body, B),
                Z = {};
            return Z = T4Q(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: gO(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        hGA = D9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await ur1.parseXmlErrorBody(A.body, B)
                },
                Z = h4Q(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await X4Q(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await H4Q(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await z4Q(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await E4Q(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await V4Q(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await K4Q(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await C4Q(Q, B);
                default:
                    let D = Q.body;
                    return v4Q({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        X4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = P4Q(Q.Error, B),
                D = new SGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        V4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = S4Q(Q.Error, B),
                D = new fGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        K4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = j4Q(Q.Error, B),
                D = new _GA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        C4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = y4Q(Q.Error, B),
                D = new xGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        H4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = k4Q(Q.Error, B),
                D = new jGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        z4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = _4Q(Q.Error, B),
                D = new yGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        E4Q = D9(async (A, B) => {
            let Q = A.body,
                Z = x4Q(Q.Error, B),
                D = new kGA({
                    $metadata: gO(A),
                    ...Z
                });
            return H5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        U4Q = D9((A, B) => {
            let Q = {};
            if (A[Hi] != null) Q[Hi] = A[Hi];
            if (A[zi] != null) Q[zi] = A[zi];
            if (A[Ki] != null) {
                let Z = gGA(A[Ki], B);
                if (A[Ki]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Vi] != null) Q[Vi] = A[Vi];
            if (A[Xi] != null) Q[Xi] = A[Xi];
            if (A[jr1] != null) {
                let Z = R4Q(A[jr1], B);
                if (A[jr1]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[kr1] != null) {
                let Z = M4Q(A[kr1], B);
                if (A[kr1]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[$r1] != null) Q[$r1] = A[$r1];
            if (A[Pr1] != null) Q[Pr1] = A[Pr1];
            if (A[yr1] != null) Q[yr1] = A[yr1];
            if (A[fO] != null) Q[fO] = A[fO];
            if (A[Lr1] != null) {
                let Z = N4Q(A[Lr1], B);
                if (A[Lr1]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        w4Q = D9((A, B) => {
            let Q = {};
            if (A[Hi] != null) Q[Hi] = A[Hi];
            if (A[zi] != null) Q[zi] = A[zi];
            if (A[xr1] != null) Q[xr1] = A[xr1];
            if (A[Mr1] != null) Q[Mr1] = A[Mr1];
            if (A[Ki] != null) {
                let Z = gGA(A[Ki], B);
                if (A[Ki]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Vi] != null) Q[Vi] = A[Vi];
            if (A[Xi] != null) Q[Xi] = A[Xi];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        gGA = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = $4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        $4Q = D9((A, B) => {
            let Q = {};
            if (A[vr1] != null) Q[vr1] = A[vr1];
            return Q
        }, "se_PolicyDescriptorType"),
        q4Q = D9((A, B) => {
            let Q = {};
            if (A[Nr1] != null) Q[Nr1] = A[Nr1];
            if (A[Ur1] != null) Q[Ur1] = A[Ur1];
            return Q
        }, "se_ProvidedContext"),
        N4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = q4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        L4Q = D9((A, B) => {
            let Q = {};
            if (A[qr1] != null) Q[qr1] = A[qr1];
            if (A[_r1] != null) Q[_r1] = A[_r1];
            return Q
        }, "se_Tag"),
        M4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        R4Q = D9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = L4Q(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        uGA = D9((A, B) => {
            let Q = {};
            if (A[Hr1] != null) Q[Hr1] = H5.expectString(A[Hr1]);
            if (A[zr1] != null) Q[zr1] = H5.expectString(A[zr1]);
            return Q
        }, "de_AssumedRoleUser"),
        O4Q = D9((A, B) => {
            let Q = {};
            if (A[Ji] != null) Q[Ji] = mGA(A[Ji], B);
            if (A[Wi] != null) Q[Wi] = uGA(A[Wi], B);
            if (A[Ci] != null) Q[Ci] = H5.strictParseInt32(A[Ci]);
            if (A[fO] != null) Q[fO] = H5.expectString(A[fO]);
            return Q
        }, "de_AssumeRoleResponse"),
        T4Q = D9((A, B) => {
            let Q = {};
            if (A[Ji] != null) Q[Ji] = mGA(A[Ji], B);
            if (A[Tr1] != null) Q[Tr1] = H5.expectString(A[Tr1]);
            if (A[Wi] != null) Q[Wi] = uGA(A[Wi], B);
            if (A[Ci] != null) Q[Ci] = H5.strictParseInt32(A[Ci]);
            if (A[Rr1] != null) Q[Rr1] = H5.expectString(A[Rr1]);
            if (A[Er1] != null) Q[Er1] = H5.expectString(A[Er1]);
            if (A[fO] != null) Q[fO] = H5.expectString(A[fO]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        mGA = D9((A, B) => {
            let Q = {};
            if (A[Cr1] != null) Q[Cr1] = H5.expectString(A[Cr1]);
            if (A[Or1] != null) Q[Or1] = H5.expectString(A[Or1]);
            if (A[Sr1] != null) Q[Sr1] = H5.expectString(A[Sr1]);
            if (A[wr1] != null) Q[wr1] = H5.expectNonNull(H5.parseRfc3339DateTimeWithOffset(A[wr1]));
            return Q
        }, "de_Credentials"),
        P4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_ExpiredTokenException"),
        S4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        j4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_IDPRejectedClaimException"),
        y4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        k4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        _4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        x4Q = D9((A, B) => {
            let Q = {};
            if (A[sD] != null) Q[sD] = H5.expectString(A[sD]);
            return Q
        }, "de_RegionDisabledException"),
        gO = D9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        v4Q = H5.withBaseException(hO),
        dGA = D9(async (A, B, Q, Z, D) => {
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
            return new F4Q.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        cGA = {
            "content-type": "application/x-www-form-urlencoded"
        },
        lGA = "2011-06-15",
        pGA = "Action",
        Cr1 = "AccessKeyId",
        b4Q = "AssumeRole",
        Hr1 = "AssumedRoleId",
        Wi = "AssumedRoleUser",
        f4Q = "AssumeRoleWithWebIdentity",
        zr1 = "Arn",
        Er1 = "Audience",
        Ji = "Credentials",
        Ur1 = "ContextAssertion",
        Xi = "DurationSeconds",
        wr1 = "Expiration",
        $r1 = "ExternalId",
        qr1 = "Key",
        Vi = "Policy",
        Ki = "PolicyArns",
        Nr1 = "ProviderArn",
        Lr1 = "ProvidedContexts",
        Mr1 = "ProviderId",
        Ci = "PackedPolicySize",
        Rr1 = "Provider",
        Hi = "RoleArn",
        zi = "RoleSessionName",
        Or1 = "SecretAccessKey",
        Tr1 = "SubjectFromWebIdentityToken",
        fO = "SourceIdentity",
        Pr1 = "SerialNumber",
        Sr1 = "SessionToken",
        jr1 = "Tags",
        yr1 = "TokenCode",
        kr1 = "TransitiveTagKeys",
        iGA = "Version",
        _r1 = "Value",
        xr1 = "WebIdentityToken",
        vr1 = "arn",
        sD = "message",
        nGA = D9((A) => Object.entries(A).map(([B, Q]) => H5.extendedEncodeURIComponent(B) + "=" + H5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        h4Q = D9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        mr1 = class extends Z4Q.Command.classBuilder().ep(D4Q.commonParams).m(function(A, B, Q, Z) {
            return [Q4Q.getSerdePlugin(Q, this.serialize, this.deserialize), B4Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, PGA).ser(I4Q).de(W4Q).build() {
            static {
                D9(this, "AssumeRoleCommand")
            }
        },
        g4Q = P6(),
        u4Q = y3(),
        m4Q = C6(),
        d4Q = u91(),
        dr1 = class extends m4Q.Command.classBuilder().ep(d4Q.commonParams).m(function(A, B, Q, Z) {
            return [u4Q.getSerdePlugin(Q, this.serialize, this.deserialize), g4Q.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(vGA, bGA).ser(Y4Q).de(J4Q).build() {
            static {
                D9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        c4Q = g91(),
        l4Q = {
            AssumeRoleCommand: mr1,
            AssumeRoleWithWebIdentityCommand: dr1
        },
        aGA = class extends c4Q.STSClient {
            static {
                D9(this, "STS")
            }
        };
    A4Q.createAggregatedClient(l4Q, aGA);
    var p4Q = u91(),
        fr1 = Ww(),
        OGA = "us-east-1",
        sGA = D9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        rGA = D9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${OGA} (STS default)`), Z ?? D ?? OGA
        }, "resolveRegion"),
        i4Q = D9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await rGA(X, A?.parentClientConfig?.region, K), H = !oGA(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: D9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new mr1(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = sGA(I),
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
                return fr1.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        n4Q = D9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await rGA(W, A?.parentClientConfig?.region, X), K = !oGA(J);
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
                } = await Q.send(new dr1(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = sGA(G),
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
                if (F) fr1.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return fr1.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        oGA = D9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        tGA = g91(),
        eGA = D9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    D9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        AFA = D9((A = {}, B) => i4Q(A, eGA(tGA.STSClient, B)), "getDefaultRoleAssumer"),
        BFA = D9((A = {}, B) => n4Q(A, eGA(tGA.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        a4Q = D9((A) => (B) => A({
            roleAssumer: AFA(B),
            roleAssumerWithWebIdentity: BFA(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
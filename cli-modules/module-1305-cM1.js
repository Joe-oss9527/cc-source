var cM1 = E((Oq5, lD0) => {
    var {
        defineProperty: dM1,
        getOwnPropertyDescriptor: cg4,
        getOwnPropertyNames: lg4
    } = Object, pg4 = Object.prototype.hasOwnProperty, Y9 = (A, B) => dM1(A, "name", {
        value: B,
        configurable: !0
    }), ig4 = (A, B) => {
        for (var Q in B) dM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, fD0 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of lg4(B))
                if (!pg4.call(A, D) && D !== Q) dM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = cg4(B, D)) || Z.enumerable
                })
        }
        return A
    }, ng4 = (A, B, Q) => (fD0(A, B, "default"), Q && fD0(Q, B, "default")), ag4 = (A) => fD0(dM1({}, "__esModule", {
        value: !0
    }), A), gD0 = {};
    ig4(gD0, {
        AssumeRoleCommand: () => dD0,
        AssumeRoleResponseFilterSensitiveLog: () => Rz2,
        AssumeRoleWithWebIdentityCommand: () => cD0,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => kz2,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => _z2,
        ClientInputEndpointParameters: () => uu4.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => uD0,
        ExpiredTokenException: () => Oz2,
        IDPCommunicationErrorException: () => xz2,
        IDPRejectedClaimException: () => jz2,
        InvalidIdentityTokenException: () => yz2,
        MalformedPolicyDocumentException: () => Tz2,
        PackedPolicyTooLargeException: () => Pz2,
        RegionDisabledException: () => Sz2,
        STS: () => pz2,
        STSServiceException: () => DP,
        decorateDefaultCredentialProvider: () => cu4,
        getDefaultRoleAssumer: () => oz2,
        getDefaultRoleAssumerWithWebIdentity: () => tz2
    });
    lD0.exports = ag4(gD0);
    ng4(gD0, G51(), lD0.exports);
    var sg4 = M8(),
        rg4 = P6(),
        og4 = y3(),
        tg4 = M8(),
        eg4 = F51(),
        Mz2 = M8(),
        Au4 = M8(),
        DP = class A extends Au4.ServiceException {
            static {
                Y9(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        uD0 = Y9((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: Mz2.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        Rz2 = Y9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: uD0(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        Oz2 = class A extends DP {
            static {
                Y9(this, "ExpiredTokenException")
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
        Tz2 = class A extends DP {
            static {
                Y9(this, "MalformedPolicyDocumentException")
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
        Pz2 = class A extends DP {
            static {
                Y9(this, "PackedPolicyTooLargeException")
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
        Sz2 = class A extends DP {
            static {
                Y9(this, "RegionDisabledException")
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
        jz2 = class A extends DP {
            static {
                Y9(this, "IDPRejectedClaimException")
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
        yz2 = class A extends DP {
            static {
                Y9(this, "InvalidIdentityTokenException")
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
        kz2 = Y9((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: Mz2.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        _z2 = Y9((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: uD0(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        xz2 = class A extends DP {
            static {
                Y9(this, "IDPCommunicationErrorException")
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
        mD0 = vV(),
        Bu4 = TC(),
        q5 = M8(),
        Qu4 = Y9(async (A, B) => {
            let Q = uz2,
                Z;
            return Z = lz2({
                ...Ku4(A, B),
                [dz2]: yu4,
                [cz2]: mz2
            }), gz2(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        Zu4 = Y9(async (A, B) => {
            let Q = uz2,
                Z;
            return Z = lz2({
                ...Cu4(A, B),
                [dz2]: ku4,
                [cz2]: mz2
            }), gz2(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        Du4 = Y9(async (A, B) => {
            if (A.statusCode >= 300) return vz2(A, B);
            let Q = await mD0.parseXmlBody(A.body, B),
                Z = {};
            return Z = qu4(Q.AssumeRoleResult, B), {
                $metadata: GP(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        Gu4 = Y9(async (A, B) => {
            if (A.statusCode >= 300) return vz2(A, B);
            let Q = await mD0.parseXmlBody(A.body, B),
                Z = {};
            return Z = Nu4(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: GP(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        vz2 = Y9(async (A, B) => {
            let Q = {
                    ...A,
                    body: await mD0.parseXmlErrorBody(A.body, B)
                },
                Z = _u4(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await Fu4(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await Ju4(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await Xu4(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await Vu4(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await Iu4(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await Yu4(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await Wu4(Q, B);
                default:
                    let D = Q.body;
                    return ju4({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        Fu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Lu4(Q.Error, B),
                D = new Oz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        Iu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Mu4(Q.Error, B),
                D = new xz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        Yu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Ru4(Q.Error, B),
                D = new jz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        Wu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Ou4(Q.Error, B),
                D = new yz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        Ju4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Tu4(Q.Error, B),
                D = new Tz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        Xu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Pu4(Q.Error, B),
                D = new Pz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        Vu4 = Y9(async (A, B) => {
            let Q = A.body,
                Z = Su4(Q.Error, B),
                D = new Sz2({
                    $metadata: GP(A),
                    ...Z
                });
            return q5.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        Ku4 = Y9((A, B) => {
            let Q = {};
            if (A[Jo] != null) Q[Jo] = A[Jo];
            if (A[Xo] != null) Q[Xo] = A[Xo];
            if (A[Yo] != null) {
                let Z = bz2(A[Yo], B);
                if (A[Yo]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Io] != null) Q[Io] = A[Io];
            if (A[Fo] != null) Q[Fo] = A[Fo];
            if (A[yD0] != null) {
                let Z = $u4(A[yD0], B);
                if (A[yD0]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[_D0] != null) {
                let Z = wu4(A[_D0], B);
                if (A[_D0]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[qD0] != null) Q[qD0] = A[qD0];
            if (A[SD0] != null) Q[SD0] = A[SD0];
            if (A[kD0] != null) Q[kD0] = A[kD0];
            if (A[ZP] != null) Q[ZP] = A[ZP];
            if (A[MD0] != null) {
                let Z = Eu4(A[MD0], B);
                if (A[MD0]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        Cu4 = Y9((A, B) => {
            let Q = {};
            if (A[Jo] != null) Q[Jo] = A[Jo];
            if (A[Xo] != null) Q[Xo] = A[Xo];
            if (A[vD0] != null) Q[vD0] = A[vD0];
            if (A[RD0] != null) Q[RD0] = A[RD0];
            if (A[Yo] != null) {
                let Z = bz2(A[Yo], B);
                if (A[Yo]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[Io] != null) Q[Io] = A[Io];
            if (A[Fo] != null) Q[Fo] = A[Fo];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        bz2 = Y9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Hu4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        Hu4 = Y9((A, B) => {
            let Q = {};
            if (A[bD0] != null) Q[bD0] = A[bD0];
            return Q
        }, "se_PolicyDescriptorType"),
        zu4 = Y9((A, B) => {
            let Q = {};
            if (A[LD0] != null) Q[LD0] = A[LD0];
            if (A[wD0] != null) Q[wD0] = A[wD0];
            return Q
        }, "se_ProvidedContext"),
        Eu4 = Y9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = zu4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        Uu4 = Y9((A, B) => {
            let Q = {};
            if (A[ND0] != null) Q[ND0] = A[ND0];
            if (A[xD0] != null) Q[xD0] = A[xD0];
            return Q
        }, "se_Tag"),
        wu4 = Y9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        $u4 = Y9((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Uu4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        fz2 = Y9((A, B) => {
            let Q = {};
            if (A[zD0] != null) Q[zD0] = q5.expectString(A[zD0]);
            if (A[ED0] != null) Q[ED0] = q5.expectString(A[ED0]);
            return Q
        }, "de_AssumedRoleUser"),
        qu4 = Y9((A, B) => {
            let Q = {};
            if (A[Go] != null) Q[Go] = hz2(A[Go], B);
            if (A[Do] != null) Q[Do] = fz2(A[Do], B);
            if (A[Wo] != null) Q[Wo] = q5.strictParseInt32(A[Wo]);
            if (A[ZP] != null) Q[ZP] = q5.expectString(A[ZP]);
            return Q
        }, "de_AssumeRoleResponse"),
        Nu4 = Y9((A, B) => {
            let Q = {};
            if (A[Go] != null) Q[Go] = hz2(A[Go], B);
            if (A[PD0] != null) Q[PD0] = q5.expectString(A[PD0]);
            if (A[Do] != null) Q[Do] = fz2(A[Do], B);
            if (A[Wo] != null) Q[Wo] = q5.strictParseInt32(A[Wo]);
            if (A[OD0] != null) Q[OD0] = q5.expectString(A[OD0]);
            if (A[UD0] != null) Q[UD0] = q5.expectString(A[UD0]);
            if (A[ZP] != null) Q[ZP] = q5.expectString(A[ZP]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        hz2 = Y9((A, B) => {
            let Q = {};
            if (A[HD0] != null) Q[HD0] = q5.expectString(A[HD0]);
            if (A[TD0] != null) Q[TD0] = q5.expectString(A[TD0]);
            if (A[jD0] != null) Q[jD0] = q5.expectString(A[jD0]);
            if (A[$D0] != null) Q[$D0] = q5.expectNonNull(q5.parseRfc3339DateTimeWithOffset(A[$D0]));
            return Q
        }, "de_Credentials"),
        Lu4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_ExpiredTokenException"),
        Mu4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        Ru4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_IDPRejectedClaimException"),
        Ou4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        Tu4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        Pu4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        Su4 = Y9((A, B) => {
            let Q = {};
            if (A[XG] != null) Q[XG] = q5.expectString(A[XG]);
            return Q
        }, "de_RegionDisabledException"),
        GP = Y9((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        ju4 = q5.withBaseException(DP),
        gz2 = Y9(async (A, B, Q, Z, D) => {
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
            return new Bu4.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        uz2 = {
            "content-type": "application/x-www-form-urlencoded"
        },
        mz2 = "2011-06-15",
        dz2 = "Action",
        HD0 = "AccessKeyId",
        yu4 = "AssumeRole",
        zD0 = "AssumedRoleId",
        Do = "AssumedRoleUser",
        ku4 = "AssumeRoleWithWebIdentity",
        ED0 = "Arn",
        UD0 = "Audience",
        Go = "Credentials",
        wD0 = "ContextAssertion",
        Fo = "DurationSeconds",
        $D0 = "Expiration",
        qD0 = "ExternalId",
        ND0 = "Key",
        Io = "Policy",
        Yo = "PolicyArns",
        LD0 = "ProviderArn",
        MD0 = "ProvidedContexts",
        RD0 = "ProviderId",
        Wo = "PackedPolicySize",
        OD0 = "Provider",
        Jo = "RoleArn",
        Xo = "RoleSessionName",
        TD0 = "SecretAccessKey",
        PD0 = "SubjectFromWebIdentityToken",
        ZP = "SourceIdentity",
        SD0 = "SerialNumber",
        jD0 = "SessionToken",
        yD0 = "Tags",
        kD0 = "TokenCode",
        _D0 = "TransitiveTagKeys",
        cz2 = "Version",
        xD0 = "Value",
        vD0 = "WebIdentityToken",
        bD0 = "arn",
        XG = "message",
        lz2 = Y9((A) => Object.entries(A).map(([B, Q]) => q5.extendedEncodeURIComponent(B) + "=" + q5.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        _u4 = Y9((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        dD0 = class extends tg4.Command.classBuilder().ep(eg4.commonParams).m(function(A, B, Q, Z) {
            return [og4.getSerdePlugin(Q, this.serialize, this.deserialize), rg4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, Rz2).ser(Qu4).de(Du4).build() {
            static {
                Y9(this, "AssumeRoleCommand")
            }
        },
        xu4 = P6(),
        vu4 = y3(),
        bu4 = M8(),
        fu4 = F51(),
        cD0 = class extends bu4.Command.classBuilder().ep(fu4.commonParams).m(function(A, B, Q, Z) {
            return [vu4.getSerdePlugin(Q, this.serialize, this.deserialize), xu4.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(kz2, _z2).ser(Zu4).de(Gu4).build() {
            static {
                Y9(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        hu4 = G51(),
        gu4 = {
            AssumeRoleCommand: dD0,
            AssumeRoleWithWebIdentityCommand: cD0
        },
        pz2 = class extends hu4.STSClient {
            static {
                Y9(this, "STS")
            }
        };
    sg4.createAggregatedClient(gu4, pz2);
    var uu4 = F51(),
        hD0 = ZE(),
        Lz2 = "us-east-1",
        iz2 = Y9((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        nz2 = Y9(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${Lz2} (STS default)`), Z ?? D ?? Lz2
        }, "resolveRegion"),
        mu4 = Y9((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await nz2(X, A?.parentClientConfig?.region, K), H = !az2(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: Y9(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new dD0(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = iz2(I),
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
                return hD0.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        du4 = Y9((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await nz2(W, A?.parentClientConfig?.region, X), K = !az2(J);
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
                } = await Q.send(new cD0(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = iz2(G),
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
                if (F) hD0.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return hD0.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        az2 = Y9((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        sz2 = G51(),
        rz2 = Y9((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    Y9(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        oz2 = Y9((A = {}, B) => mu4(A, rz2(sz2.STSClient, B)), "getDefaultRoleAssumer"),
        tz2 = Y9((A = {}, B) => du4(A, rz2(sz2.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        cu4 = Y9((A) => (B) => A({
            roleAssumer: oz2(B),
            roleAssumerWithWebIdentity: tz2(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
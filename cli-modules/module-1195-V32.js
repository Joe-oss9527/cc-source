var V32 = E((LE5, s50) => {
    var {
        defineProperty: iN1,
        getOwnPropertyDescriptor: fU4,
        getOwnPropertyNames: hU4
    } = Object, gU4 = Object.prototype.hasOwnProperty, jA = (A, B) => iN1(A, "name", {
        value: B,
        configurable: !0
    }), uU4 = (A, B) => {
        for (var Q in B) iN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, c50 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of hU4(B))
                if (!gU4.call(A, D) && D !== Q) iN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = fU4(B, D)) || Z.enumerable
                })
        }
        return A
    }, mU4 = (A, B, Q) => (c50(A, B, "default"), Q && c50(Q, B, "default")), dU4 = (A) => c50(iN1({}, "__esModule", {
        value: !0
    }), A), p50 = {};
    uU4(p50, {
        AssumeRoleCommand: () => n50,
        AssumeRoleResponseFilterSensitiveLog: () => m52,
        AssumeRoleWithSAMLCommand: () => o52,
        AssumeRoleWithSAMLRequestFilterSensitiveLog: () => d52,
        AssumeRoleWithSAMLResponseFilterSensitiveLog: () => c52,
        AssumeRoleWithWebIdentityCommand: () => a50,
        AssumeRoleWithWebIdentityRequestFilterSensitiveLog: () => l52,
        AssumeRoleWithWebIdentityResponseFilterSensitiveLog: () => p52,
        AssumeRootCommand: () => t52,
        AssumeRootResponseFilterSensitiveLog: () => i52,
        ClientInputEndpointParameters: () => H$4.ClientInputEndpointParameters,
        CredentialsFilterSensitiveLog: () => eg,
        DecodeAuthorizationMessageCommand: () => e52,
        ExpiredTokenException: () => _52,
        GetAccessKeyInfoCommand: () => A32,
        GetCallerIdentityCommand: () => B32,
        GetFederationTokenCommand: () => Q32,
        GetFederationTokenResponseFilterSensitiveLog: () => n52,
        GetSessionTokenCommand: () => Z32,
        GetSessionTokenResponseFilterSensitiveLog: () => a52,
        IDPCommunicationErrorException: () => g52,
        IDPRejectedClaimException: () => f52,
        InvalidAuthorizationMessageException: () => u52,
        InvalidIdentityTokenException: () => h52,
        MalformedPolicyDocumentException: () => x52,
        PackedPolicyTooLargeException: () => v52,
        RegionDisabledException: () => b52,
        STS: () => D32,
        STSServiceException: () => PL,
        decorateDefaultCredentialProvider: () => U$4,
        getDefaultRoleAssumer: () => J32,
        getDefaultRoleAssumerWithWebIdentity: () => X32
    });
    s50.exports = dU4(p50);
    mU4(p50, V81(), s50.exports);
    var hT = P6(),
        gT = y3(),
        cU4 = gz(),
        tB = m4(),
        PL = class A extends tB.ServiceException {
            static {
                jA(this, "STSServiceException")
            }
            constructor(B) {
                super(B);
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        _52 = class A extends PL {
            static {
                jA(this, "ExpiredTokenException")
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
        x52 = class A extends PL {
            static {
                jA(this, "MalformedPolicyDocumentException")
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
        v52 = class A extends PL {
            static {
                jA(this, "PackedPolicyTooLargeException")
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
        b52 = class A extends PL {
            static {
                jA(this, "RegionDisabledException")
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
        f52 = class A extends PL {
            static {
                jA(this, "IDPRejectedClaimException")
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
        h52 = class A extends PL {
            static {
                jA(this, "InvalidIdentityTokenException")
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
        g52 = class A extends PL {
            static {
                jA(this, "IDPCommunicationErrorException")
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
        u52 = class A extends PL {
            static {
                jA(this, "InvalidAuthorizationMessageException")
            }
            name = "InvalidAuthorizationMessageException";
            $fault = "client";
            constructor(B) {
                super({
                    name: "InvalidAuthorizationMessageException",
                    $fault: "client",
                    ...B
                });
                Object.setPrototypeOf(this, A.prototype)
            }
        },
        eg = jA((A) => ({
            ...A,
            ...A.SecretAccessKey && {
                SecretAccessKey: tB.SENSITIVE_STRING
            }
        }), "CredentialsFilterSensitiveLog"),
        m52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "AssumeRoleResponseFilterSensitiveLog"),
        d52 = jA((A) => ({
            ...A,
            ...A.SAMLAssertion && {
                SAMLAssertion: tB.SENSITIVE_STRING
            }
        }), "AssumeRoleWithSAMLRequestFilterSensitiveLog"),
        c52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "AssumeRoleWithSAMLResponseFilterSensitiveLog"),
        l52 = jA((A) => ({
            ...A,
            ...A.WebIdentityToken && {
                WebIdentityToken: tB.SENSITIVE_STRING
            }
        }), "AssumeRoleWithWebIdentityRequestFilterSensitiveLog"),
        p52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "AssumeRoleWithWebIdentityResponseFilterSensitiveLog"),
        i52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "AssumeRootResponseFilterSensitiveLog"),
        n52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "GetFederationTokenResponseFilterSensitiveLog"),
        a52 = jA((A) => ({
            ...A,
            ...A.Credentials && {
                Credentials: eg(A.Credentials)
            }
        }), "GetSessionTokenResponseFilterSensitiveLog"),
        SL = HI(),
        lU4 = tJ(),
        pU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Ew4(A, B),
                [lT]: sw4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleCommand"),
        iU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Uw4(A, B),
                [lT]: rw4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithSAMLCommand"),
        nU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...ww4(A, B),
                [lT]: ow4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_AssumeRoleWithWebIdentityCommand"),
        aU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...$w4(A, B),
                [lT]: tw4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_AssumeRootCommand"),
        sU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...qw4(A, B),
                [lT]: ew4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_DecodeAuthorizationMessageCommand"),
        rU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Nw4(A, B),
                [lT]: A$4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_GetAccessKeyInfoCommand"),
        oU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Lw4(A, B),
                [lT]: B$4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_GetCallerIdentityCommand"),
        tU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Mw4(A, B),
                [lT]: Q$4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_GetFederationTokenCommand"),
        eU4 = jA(async (A, B) => {
            let Q = dT,
                Z;
            return Z = iT({
                ...Rw4(A, B),
                [lT]: Z$4,
                [pT]: cT
            }), mT(B, Q, "/", void 0, Z)
        }, "se_GetSessionTokenCommand"),
        Aw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = jw4(Q.AssumeRoleResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_AssumeRoleCommand"),
        Bw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = yw4(Q.AssumeRoleWithSAMLResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_AssumeRoleWithSAMLCommand"),
        Qw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = kw4(Q.AssumeRoleWithWebIdentityResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_AssumeRoleWithWebIdentityCommand"),
        Zw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = _w4(Q.AssumeRootResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_AssumeRootCommand"),
        Dw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = xw4(Q.DecodeAuthorizationMessageResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_DecodeAuthorizationMessageCommand"),
        Gw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = fw4(Q.GetAccessKeyInfoResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_GetAccessKeyInfoCommand"),
        Fw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = hw4(Q.GetCallerIdentityResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_GetCallerIdentityCommand"),
        Iw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = gw4(Q.GetFederationTokenResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_GetFederationTokenCommand"),
        Yw4 = jA(async (A, B) => {
            if (A.statusCode >= 300) return uT(A, B);
            let Q = await SL.parseXmlBody(A.body, B),
                Z = {};
            return Z = uw4(Q.GetSessionTokenResult, B), {
                $metadata: cY(A),
                ...Z
            }
        }, "de_GetSessionTokenCommand"),
        uT = jA(async (A, B) => {
            let Q = {
                    ...A,
                    body: await SL.parseXmlErrorBody(A.body, B)
                },
                Z = D$4(A, Q.body);
            switch (Z) {
                case "ExpiredTokenException":
                case "com.amazonaws.sts#ExpiredTokenException":
                    throw await Ww4(Q, B);
                case "MalformedPolicyDocument":
                case "com.amazonaws.sts#MalformedPolicyDocumentException":
                    throw await Cw4(Q, B);
                case "PackedPolicyTooLarge":
                case "com.amazonaws.sts#PackedPolicyTooLargeException":
                    throw await Hw4(Q, B);
                case "RegionDisabledException":
                case "com.amazonaws.sts#RegionDisabledException":
                    throw await zw4(Q, B);
                case "IDPRejectedClaim":
                case "com.amazonaws.sts#IDPRejectedClaimException":
                    throw await Xw4(Q, B);
                case "InvalidIdentityToken":
                case "com.amazonaws.sts#InvalidIdentityTokenException":
                    throw await Kw4(Q, B);
                case "IDPCommunicationError":
                case "com.amazonaws.sts#IDPCommunicationErrorException":
                    throw await Jw4(Q, B);
                case "InvalidAuthorizationMessageException":
                case "com.amazonaws.sts#InvalidAuthorizationMessageException":
                    throw await Vw4(Q, B);
                default:
                    let D = Q.body;
                    return aw4({
                        output: A,
                        parsedBody: D.Error,
                        errorCode: Z
                    })
            }
        }, "de_CommandError"),
        Ww4 = jA(async (A, B) => {
            let Q = A.body,
                Z = vw4(Q.Error, B),
                D = new _52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_ExpiredTokenExceptionRes"),
        Jw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = mw4(Q.Error, B),
                D = new g52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_IDPCommunicationErrorExceptionRes"),
        Xw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = dw4(Q.Error, B),
                D = new f52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_IDPRejectedClaimExceptionRes"),
        Vw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = cw4(Q.Error, B),
                D = new u52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_InvalidAuthorizationMessageExceptionRes"),
        Kw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = lw4(Q.Error, B),
                D = new h52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_InvalidIdentityTokenExceptionRes"),
        Cw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = pw4(Q.Error, B),
                D = new x52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_MalformedPolicyDocumentExceptionRes"),
        Hw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = iw4(Q.Error, B),
                D = new v52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_PackedPolicyTooLargeExceptionRes"),
        zw4 = jA(async (A, B) => {
            let Q = A.body,
                Z = nw4(Q.Error, B),
                D = new b52({
                    $metadata: cY(A),
                    ...Z
                });
            return tB.decorateServiceException(D, Q)
        }, "de_RegionDisabledExceptionRes"),
        Ew4 = jA((A, B) => {
            let Q = {};
            if (A[fT] != null) Q[fT] = A[fT];
            if (A[Ur] != null) Q[Ur] = A[Ur];
            if (A[az] != null) {
                let Z = nN1(A[az], B);
                if (A[az]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[nz] != null) Q[nz] = A[nz];
            if (A[EI] != null) Q[EI] = A[EI];
            if (A[$r] != null) {
                let Z = r52(A[$r], B);
                if (A[$r]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            if (A[h50] != null) {
                let Z = Sw4(A[h50], B);
                if (A[h50]?.length === 0) Q.TransitiveTagKeys = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TransitiveTagKeys.${D}`;
                    Q[F] = G
                })
            }
            if (A[U50] != null) Q[U50] = A[U50];
            if (A[wr] != null) Q[wr] = A[wr];
            if (A[qr] != null) Q[qr] = A[qr];
            if (A[eJ] != null) Q[eJ] = A[eJ];
            if (A[P50] != null) {
                let Z = Tw4(A[P50], B);
                if (A[P50]?.length === 0) Q.ProvidedContexts = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `ProvidedContexts.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_AssumeRoleRequest"),
        Uw4 = jA((A, B) => {
            let Q = {};
            if (A[fT] != null) Q[fT] = A[fT];
            if (A[O50] != null) Q[O50] = A[O50];
            if (A[_50] != null) Q[_50] = A[_50];
            if (A[az] != null) {
                let Z = nN1(A[az], B);
                if (A[az]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[nz] != null) Q[nz] = A[nz];
            if (A[EI] != null) Q[EI] = A[EI];
            return Q
        }, "se_AssumeRoleWithSAMLRequest"),
        ww4 = jA((A, B) => {
            let Q = {};
            if (A[fT] != null) Q[fT] = A[fT];
            if (A[Ur] != null) Q[Ur] = A[Ur];
            if (A[m50] != null) Q[m50] = A[m50];
            if (A[S50] != null) Q[S50] = A[S50];
            if (A[az] != null) {
                let Z = nN1(A[az], B);
                if (A[az]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[nz] != null) Q[nz] = A[nz];
            if (A[EI] != null) Q[EI] = A[EI];
            return Q
        }, "se_AssumeRoleWithWebIdentityRequest"),
        $w4 = jA((A, B) => {
            let Q = {};
            if (A[f50] != null) Q[f50] = A[f50];
            if (A[y52] != null) {
                let Z = s52(A[y52], B);
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `TaskPolicyArn.${D}`;
                    Q[F] = G
                })
            }
            if (A[EI] != null) Q[EI] = A[EI];
            return Q
        }, "se_AssumeRootRequest"),
        qw4 = jA((A, B) => {
            let Q = {};
            if (A[w50] != null) Q[w50] = A[w50];
            return Q
        }, "se_DecodeAuthorizationMessageRequest"),
        Nw4 = jA((A, B) => {
            let Q = {};
            if (A[Hr] != null) Q[Hr] = A[Hr];
            return Q
        }, "se_GetAccessKeyInfoRequest"),
        Lw4 = jA((A, B) => {
            return {}
        }, "se_GetCallerIdentityRequest"),
        Mw4 = jA((A, B) => {
            let Q = {};
            if (A[M50] != null) Q[M50] = A[M50];
            if (A[nz] != null) Q[nz] = A[nz];
            if (A[az] != null) {
                let Z = nN1(A[az], B);
                if (A[az]?.length === 0) Q.PolicyArns = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `PolicyArns.${D}`;
                    Q[F] = G
                })
            }
            if (A[EI] != null) Q[EI] = A[EI];
            if (A[$r] != null) {
                let Z = r52(A[$r], B);
                if (A[$r]?.length === 0) Q.Tags = [];
                Object.entries(Z).forEach(([D, G]) => {
                    let F = `Tags.${D}`;
                    Q[F] = G
                })
            }
            return Q
        }, "se_GetFederationTokenRequest"),
        Rw4 = jA((A, B) => {
            let Q = {};
            if (A[EI] != null) Q[EI] = A[EI];
            if (A[wr] != null) Q[wr] = A[wr];
            if (A[qr] != null) Q[qr] = A[qr];
            return Q
        }, "se_GetSessionTokenRequest"),
        nN1 = jA((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = s52(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_policyDescriptorListType"),
        s52 = jA((A, B) => {
            let Q = {};
            if (A[d50] != null) Q[d50] = A[d50];
            return Q
        }, "se_PolicyDescriptorType"),
        Ow4 = jA((A, B) => {
            let Q = {};
            if (A[T50] != null) Q[T50] = A[T50];
            if (A[H50] != null) Q[H50] = A[H50];
            return Q
        }, "se_ProvidedContext"),
        Tw4 = jA((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Ow4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_ProvidedContextsListType"),
        Pw4 = jA((A, B) => {
            let Q = {};
            if (A[L50] != null) Q[L50] = A[L50];
            if (A[u50] != null) Q[u50] = A[u50];
            return Q
        }, "se_Tag"),
        Sw4 = jA((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                Q[`member.${Z}`] = D, Z++
            }
            return Q
        }, "se_tagKeyListType"),
        r52 = jA((A, B) => {
            let Q = {},
                Z = 1;
            for (let D of A) {
                if (D === null) continue;
                let G = Pw4(D, B);
                Object.entries(G).forEach(([F, I]) => {
                    Q[`member.${Z}.${F}`] = I
                }), Z++
            }
            return Q
        }, "se_tagListType"),
        i50 = jA((A, B) => {
            let Q = {};
            if (A[C50] != null) Q[C50] = tB.expectString(A[C50]);
            if (A[bT] != null) Q[bT] = tB.expectString(A[bT]);
            return Q
        }, "de_AssumedRoleUser"),
        jw4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            if (A[vT] != null) Q[vT] = i50(A[vT], B);
            if (A[sz] != null) Q[sz] = tB.strictParseInt32(A[sz]);
            if (A[eJ] != null) Q[eJ] = tB.expectString(A[eJ]);
            return Q
        }, "de_AssumeRoleResponse"),
        yw4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            if (A[vT] != null) Q[vT] = i50(A[vT], B);
            if (A[sz] != null) Q[sz] = tB.strictParseInt32(A[sz]);
            if (A[y50] != null) Q[y50] = tB.expectString(A[y50]);
            if (A[v50] != null) Q[v50] = tB.expectString(A[v50]);
            if (A[N50] != null) Q[N50] = tB.expectString(A[N50]);
            if (A[Er] != null) Q[Er] = tB.expectString(A[Er]);
            if (A[R50] != null) Q[R50] = tB.expectString(A[R50]);
            if (A[eJ] != null) Q[eJ] = tB.expectString(A[eJ]);
            return Q
        }, "de_AssumeRoleWithSAMLResponse"),
        kw4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            if (A[x50] != null) Q[x50] = tB.expectString(A[x50]);
            if (A[vT] != null) Q[vT] = i50(A[vT], B);
            if (A[sz] != null) Q[sz] = tB.strictParseInt32(A[sz]);
            if (A[j50] != null) Q[j50] = tB.expectString(A[j50]);
            if (A[Er] != null) Q[Er] = tB.expectString(A[Er]);
            if (A[eJ] != null) Q[eJ] = tB.expectString(A[eJ]);
            return Q
        }, "de_AssumeRoleWithWebIdentityResponse"),
        _w4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            if (A[eJ] != null) Q[eJ] = tB.expectString(A[eJ]);
            return Q
        }, "de_AssumeRootResponse"),
        Nr = jA((A, B) => {
            let Q = {};
            if (A[Hr] != null) Q[Hr] = tB.expectString(A[Hr]);
            if (A[k50] != null) Q[k50] = tB.expectString(A[k50]);
            if (A[b50] != null) Q[b50] = tB.expectString(A[b50]);
            if (A[E50] != null) Q[E50] = tB.expectNonNull(tB.parseRfc3339DateTimeWithOffset(A[E50]));
            return Q
        }, "de_Credentials"),
        xw4 = jA((A, B) => {
            let Q = {};
            if (A[z50] != null) Q[z50] = tB.expectString(A[z50]);
            return Q
        }, "de_DecodeAuthorizationMessageResponse"),
        vw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_ExpiredTokenException"),
        bw4 = jA((A, B) => {
            let Q = {};
            if (A[q50] != null) Q[q50] = tB.expectString(A[q50]);
            if (A[bT] != null) Q[bT] = tB.expectString(A[bT]);
            return Q
        }, "de_FederatedUser"),
        fw4 = jA((A, B) => {
            let Q = {};
            if (A[zr] != null) Q[zr] = tB.expectString(A[zr]);
            return Q
        }, "de_GetAccessKeyInfoResponse"),
        hw4 = jA((A, B) => {
            let Q = {};
            if (A[g50] != null) Q[g50] = tB.expectString(A[g50]);
            if (A[zr] != null) Q[zr] = tB.expectString(A[zr]);
            if (A[bT] != null) Q[bT] = tB.expectString(A[bT]);
            return Q
        }, "de_GetCallerIdentityResponse"),
        gw4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            if (A[$50] != null) Q[$50] = bw4(A[$50], B);
            if (A[sz] != null) Q[sz] = tB.strictParseInt32(A[sz]);
            return Q
        }, "de_GetFederationTokenResponse"),
        uw4 = jA((A, B) => {
            let Q = {};
            if (A[zI] != null) Q[zI] = Nr(A[zI], B);
            return Q
        }, "de_GetSessionTokenResponse"),
        mw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_IDPCommunicationErrorException"),
        dw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_IDPRejectedClaimException"),
        cw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_InvalidAuthorizationMessageException"),
        lw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_InvalidIdentityTokenException"),
        pw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_MalformedPolicyDocumentException"),
        iw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_PackedPolicyTooLargeException"),
        nw4 = jA((A, B) => {
            let Q = {};
            if (A[wZ] != null) Q[wZ] = tB.expectString(A[wZ]);
            return Q
        }, "de_RegionDisabledException"),
        cY = jA((A) => ({
            httpStatusCode: A.statusCode,
            requestId: A.headers["x-amzn-requestid"] ?? A.headers["x-amzn-request-id"] ?? A.headers["x-amz-request-id"],
            extendedRequestId: A.headers["x-amz-id-2"],
            cfId: A.headers["x-amz-cf-id"]
        }), "deserializeMetadata"),
        aw4 = tB.withBaseException(PL),
        mT = jA(async (A, B, Q, Z, D) => {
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
            return new lU4.HttpRequest(W)
        }, "buildHttpRpcRequest"),
        dT = {
            "content-type": "application/x-www-form-urlencoded"
        },
        cT = "2011-06-15",
        lT = "Action",
        Hr = "AccessKeyId",
        sw4 = "AssumeRole",
        C50 = "AssumedRoleId",
        vT = "AssumedRoleUser",
        rw4 = "AssumeRoleWithSAML",
        ow4 = "AssumeRoleWithWebIdentity",
        tw4 = "AssumeRoot",
        zr = "Account",
        bT = "Arn",
        Er = "Audience",
        zI = "Credentials",
        H50 = "ContextAssertion",
        ew4 = "DecodeAuthorizationMessage",
        z50 = "DecodedMessage",
        EI = "DurationSeconds",
        E50 = "Expiration",
        U50 = "ExternalId",
        w50 = "EncodedMessage",
        $50 = "FederatedUser",
        q50 = "FederatedUserId",
        A$4 = "GetAccessKeyInfo",
        B$4 = "GetCallerIdentity",
        Q$4 = "GetFederationToken",
        Z$4 = "GetSessionToken",
        N50 = "Issuer",
        L50 = "Key",
        M50 = "Name",
        R50 = "NameQualifier",
        nz = "Policy",
        az = "PolicyArns",
        O50 = "PrincipalArn",
        T50 = "ProviderArn",
        P50 = "ProvidedContexts",
        S50 = "ProviderId",
        sz = "PackedPolicySize",
        j50 = "Provider",
        fT = "RoleArn",
        Ur = "RoleSessionName",
        y50 = "Subject",
        k50 = "SecretAccessKey",
        _50 = "SAMLAssertion",
        x50 = "SubjectFromWebIdentityToken",
        eJ = "SourceIdentity",
        wr = "SerialNumber",
        v50 = "SubjectType",
        b50 = "SessionToken",
        $r = "Tags",
        qr = "TokenCode",
        f50 = "TargetPrincipal",
        y52 = "TaskPolicyArn",
        h50 = "TransitiveTagKeys",
        g50 = "UserId",
        pT = "Version",
        u50 = "Value",
        m50 = "WebIdentityToken",
        d50 = "arn",
        wZ = "message",
        iT = jA((A) => Object.entries(A).map(([B, Q]) => tB.extendedEncodeURIComponent(B) + "=" + tB.extendedEncodeURIComponent(Q)).join("&"), "buildFormUrlencodedString"),
        D$4 = jA((A, B) => {
            if (B.Error?.Code !== void 0) return B.Error.Code;
            if (A.statusCode == 404) return "NotFound"
        }, "loadQueryErrorCode"),
        n50 = class extends tB.Command.classBuilder().ep(cU4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRole", {}).n("STSClient", "AssumeRoleCommand").f(void 0, m52).ser(pU4).de(Aw4).build() {
            static {
                jA(this, "AssumeRoleCommand")
            }
        },
        G$4 = gz(),
        o52 = class extends tB.Command.classBuilder().ep(G$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithSAML", {}).n("STSClient", "AssumeRoleWithSAMLCommand").f(d52, c52).ser(iU4).de(Bw4).build() {
            static {
                jA(this, "AssumeRoleWithSAMLCommand")
            }
        },
        F$4 = gz(),
        a50 = class extends tB.Command.classBuilder().ep(F$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoleWithWebIdentity", {}).n("STSClient", "AssumeRoleWithWebIdentityCommand").f(l52, p52).ser(nU4).de(Qw4).build() {
            static {
                jA(this, "AssumeRoleWithWebIdentityCommand")
            }
        },
        I$4 = gz(),
        t52 = class extends tB.Command.classBuilder().ep(I$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "AssumeRoot", {}).n("STSClient", "AssumeRootCommand").f(void 0, i52).ser(aU4).de(Zw4).build() {
            static {
                jA(this, "AssumeRootCommand")
            }
        },
        Y$4 = gz(),
        e52 = class extends tB.Command.classBuilder().ep(Y$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "DecodeAuthorizationMessage", {}).n("STSClient", "DecodeAuthorizationMessageCommand").f(void 0, void 0).ser(sU4).de(Dw4).build() {
            static {
                jA(this, "DecodeAuthorizationMessageCommand")
            }
        },
        W$4 = gz(),
        A32 = class extends tB.Command.classBuilder().ep(W$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "GetAccessKeyInfo", {}).n("STSClient", "GetAccessKeyInfoCommand").f(void 0, void 0).ser(rU4).de(Gw4).build() {
            static {
                jA(this, "GetAccessKeyInfoCommand")
            }
        },
        J$4 = gz(),
        B32 = class extends tB.Command.classBuilder().ep(J$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "GetCallerIdentity", {}).n("STSClient", "GetCallerIdentityCommand").f(void 0, void 0).ser(oU4).de(Fw4).build() {
            static {
                jA(this, "GetCallerIdentityCommand")
            }
        },
        X$4 = gz(),
        Q32 = class extends tB.Command.classBuilder().ep(X$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "GetFederationToken", {}).n("STSClient", "GetFederationTokenCommand").f(void 0, n52).ser(tU4).de(Iw4).build() {
            static {
                jA(this, "GetFederationTokenCommand")
            }
        },
        V$4 = gz(),
        Z32 = class extends tB.Command.classBuilder().ep(V$4.commonParams).m(function(A, B, Q, Z) {
            return [gT.getSerdePlugin(Q, this.serialize, this.deserialize), hT.getEndpointPlugin(Q, A.getEndpointParameterInstructions())]
        }).s("AWSSecurityTokenServiceV20110615", "GetSessionToken", {}).n("STSClient", "GetSessionTokenCommand").f(void 0, a52).ser(eU4).de(Yw4).build() {
            static {
                jA(this, "GetSessionTokenCommand")
            }
        },
        K$4 = V81(),
        C$4 = {
            AssumeRoleCommand: n50,
            AssumeRoleWithSAMLCommand: o52,
            AssumeRoleWithWebIdentityCommand: a50,
            AssumeRootCommand: t52,
            DecodeAuthorizationMessageCommand: e52,
            GetAccessKeyInfoCommand: A32,
            GetCallerIdentityCommand: B32,
            GetFederationTokenCommand: Q32,
            GetSessionTokenCommand: Z32
        },
        D32 = class extends K$4.STSClient {
            static {
                jA(this, "STS")
            }
        };
    tB.createAggregatedClient(C$4, D32);
    var H$4 = gz(),
        l50 = hz(),
        k52 = "us-east-1",
        G32 = jA((A) => {
            if (typeof A?.Arn === "string") {
                let B = A.Arn.split(":");
                if (B.length > 4 && B[4] !== "") return B[4]
            }
            return
        }, "getAccountIdFromAssumedRoleUser"),
        F32 = jA(async (A, B, Q) => {
            let Z = typeof A === "function" ? await A() : A,
                D = typeof B === "function" ? await B() : B;
            return Q?.debug?.("@aws-sdk/client-sts::resolveRegion", "accepting first of:", `${Z} (provider)`, `${D} (parent client)`, `${k52} (STS default)`), Z ?? D ?? k52
        }, "resolveRegion"),
        z$4 = jA((A, B) => {
            let Q, Z;
            return async (D, G) => {
                if (Z = D, !Q) {
                    let {
                        logger: J = A?.parentClientConfig?.logger,
                        region: X,
                        requestHandler: V = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: K
                    } = A, C = await F32(X, A?.parentClientConfig?.region, K), H = !I32(V);
                    Q = new B({
                        profile: A?.parentClientConfig?.profile,
                        credentialDefaultProvider: jA(() => async () => Z, "credentialDefaultProvider"),
                        region: C,
                        requestHandler: H ? V : void 0,
                        logger: J
                    })
                }
                let {
                    Credentials: F,
                    AssumedRoleUser: I
                } = await Q.send(new n50(G));
                if (!F || !F.AccessKeyId || !F.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRole call with role ${G.RoleArn}`);
                let Y = G32(I),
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
                return l50.setCredentialFeature(W, "CREDENTIALS_STS_ASSUME_ROLE", "i"), W
            }
        }, "getDefaultRoleAssumer"),
        E$4 = jA((A, B) => {
            let Q;
            return async (Z) => {
                if (!Q) {
                    let {
                        logger: Y = A?.parentClientConfig?.logger,
                        region: W,
                        requestHandler: J = A?.parentClientConfig?.requestHandler,
                        credentialProviderLogger: X
                    } = A, V = await F32(W, A?.parentClientConfig?.region, X), K = !I32(J);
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
                } = await Q.send(new a50(Z));
                if (!D || !D.AccessKeyId || !D.SecretAccessKey) throw new Error(`Invalid response from STS.assumeRoleWithWebIdentity call with role ${Z.RoleArn}`);
                let F = G32(G),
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
                if (F) l50.setCredentialFeature(I, "RESOLVED_ACCOUNT_ID", "T");
                return l50.setCredentialFeature(I, "CREDENTIALS_STS_ASSUME_ROLE_WEB_ID", "k"), I
            }
        }, "getDefaultRoleAssumerWithWebIdentity"),
        I32 = jA((A) => {
            return A?.metadata?.handlerProtocol === "h2"
        }, "isH2"),
        Y32 = V81(),
        W32 = jA((A, B) => {
            if (!B) return A;
            else return class Q extends A {
                static {
                    jA(this, "CustomizableSTSClient")
                }
                constructor(Z) {
                    super(Z);
                    for (let D of B) this.middlewareStack.use(D)
                }
            }
        }, "getCustomizableStsClientCtor"),
        J32 = jA((A = {}, B) => z$4(A, W32(Y32.STSClient, B)), "getDefaultRoleAssumer"),
        X32 = jA((A = {}, B) => E$4(A, W32(Y32.STSClient, B)), "getDefaultRoleAssumerWithWebIdentity"),
        U$4 = jA((A) => (B) => A({
            roleAssumer: J32(B),
            roleAssumerWithWebIdentity: X32(B),
            ...B
        }), "decorateDefaultCredentialProvider")
});
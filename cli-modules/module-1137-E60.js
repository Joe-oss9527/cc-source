var E60 = E((bH5, X22) => {
    var {
        defineProperty: HN1,
        getOwnPropertyDescriptor: mY4,
        getOwnPropertyNames: dY4
    } = Object, cY4 = Object.prototype.hasOwnProperty, GG = (A, B) => HN1(A, "name", {
        value: B,
        configurable: !0
    }), lY4 = (A, B) => {
        for (var Q in B) HN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, pY4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of dY4(B))
                if (!cY4.call(A, D) && D !== Q) HN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = mY4(B, D)) || Z.enumerable
                })
        }
        return A
    }, iY4 = (A) => pY4(HN1({}, "__esModule", {
        value: !0
    }), A), F22 = {};
    lY4(F22, {
        AWSSDKSigV4Signer: () => rY4,
        AwsSdkSigV4ASigner: () => tY4,
        AwsSdkSigV4Signer: () => z60,
        NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => eY4,
        NODE_SIGV4A_CONFIG_OPTIONS: () => QW4,
        getBearerTokenEnvKey: () => I22,
        resolveAWSSDKSigV4Config: () => DW4,
        resolveAwsSdkSigV4AConfig: () => BW4,
        resolveAwsSdkSigV4Config: () => Y22,
        validateSigningProperties: () => H60
    });
    X22.exports = iY4(F22);
    var nY4 = tJ(),
        aY4 = tJ(),
        eA2 = GG((A) => aY4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        C60 = GG((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        sY4 = GG((A, B) => Math.abs(C60(B).getTime() - A) >= 300000, "isClockSkewed"),
        A22 = GG((A, B) => {
            let Q = Date.parse(A);
            if (sY4(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        I81 = GG((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        H60 = GG(async (A) => {
            let B = I81("context", A.context),
                Q = I81("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await I81("signer", Q.signer)(Z),
                F = A?.signingRegion,
                I = A?.signingRegionSet,
                Y = A?.signingName;
            return {
                config: Q,
                signer: G,
                signingRegion: F,
                signingRegionSet: I,
                signingName: Y
            }
        }, "validateSigningProperties"),
        z60 = class {
            static {
                GG(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!nY4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await H60(Q),
                    {
                        config: D,
                        signer: G
                    } = Z,
                    {
                        signingRegion: F,
                        signingName: I
                    } = Z,
                    Y = Q.context;
                if (Y?.authSchemes?.length ?? 0 > 1) {
                    let [J, X] = Y.authSchemes;
                    if (J?.name === "sigv4a" && X?.name === "sigv4") F = X?.signingRegion ?? F, I = X?.signingName ?? I
                }
                return await G.sign(A, {
                    signingDate: C60(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? eA2(B.$response);
                    if (Q) {
                        let Z = I81("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = A22(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = eA2(A);
                if (Q) {
                    let Z = I81("config", B.config);
                    Z.systemClockOffset = A22(Q, Z.systemClockOffset)
                }
            }
        },
        rY4 = z60,
        oY4 = tJ(),
        tY4 = class extends z60 {
            static {
                GG(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!oY4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await H60(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: C60(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        B22 = GG((A) => typeof A === "string" && A.length > 0 ? A.split(",").map((B) => B.trim()) : [], "getArrayForCommaSeparatedString"),
        I22 = GG((A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`, "getBearerTokenEnvKey"),
        Q22 = "AWS_AUTH_SCHEME_PREFERENCE",
        Z22 = "auth_scheme_preference",
        eY4 = {
            environmentVariableSelector: GG((A, B) => {
                if (B?.signingName) {
                    if (I22(B.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(Q22 in A)) return;
                return B22(A[Q22])
            }, "environmentVariableSelector"),
            configFileSelector: GG((A) => {
                if (!(Z22 in A)) return;
                return B22(A[Z22])
            }, "configFileSelector"),
            default: []
        },
        AW4 = CB(),
        D22 = Z9(),
        BW4 = GG((A) => {
            return A.sigv4aSigningRegionSet = AW4.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        QW4 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new D22.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new D22.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        ZW4 = hz(),
        lg = CB(),
        G22 = tA2(),
        Y22 = GG((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = W22(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = J22(A, J);
                    if (Q && !X.attributed) Z = GG(async (V) => X(V).then((K) => ZW4.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
                    else Z = X
                },
                get() {
                    return Z
                },
                enumerable: !0,
                configurable: !0
            }), A.credentials = B;
            let {
                signingEscapePath: D = !0,
                systemClockOffset: G = A.systemClockOffset || 0,
                sha256: F
            } = A, I;
            if (A.signer) I = lg.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = GG(() => lg.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
                useFipsEndpoint: await A.useFipsEndpoint(),
                useDualstackEndpoint: await A.useDualstackEndpoint()
            }) || {}, W]).then(([W, J]) => {
                let {
                    signingRegion: X,
                    signingService: V
                } = W;
                A.signingRegion = A.signingRegion || X || J, A.signingName = A.signingName || V || A.serviceId;
                let K = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || G22.SignatureV4)(K)
            }), "signer");
            else I = GG(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await lg.normalizeProvider(A.region)(),
                    properties: {}
                }, W);
                let {
                    signingRegion: J,
                    signingName: X
                } = W;
                A.signingRegion = A.signingRegion || J, A.signingName = A.signingName || X || A.serviceId;
                let V = {
                    ...A,
                    credentials: A.credentials,
                    region: A.signingRegion,
                    service: A.signingName,
                    sha256: F,
                    uriEscapePath: D
                };
                return new(A.signerConstructor || G22.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        DW4 = Y22;

    function W22(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = lg.memoizeIdentityProvider(B, lg.isIdentityExpired, lg.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = lg.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = GG(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    GG(W22, "normalizeCredentialProvider");

    function J22(A, B) {
        if (B.configBound) return B;
        let Q = GG(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    GG(J22, "bindCallerConfig")
});
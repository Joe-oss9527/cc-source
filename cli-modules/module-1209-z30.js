var z30 = E((eE5, tZ2) => {
    var {
        defineProperty: $L1,
        getOwnPropertyDescriptor: UN4,
        getOwnPropertyNames: wN4
    } = Object, $N4 = Object.prototype.hasOwnProperty, IG = (A, B) => $L1(A, "name", {
        value: B,
        configurable: !0
    }), qN4 = (A, B) => {
        for (var Q in B) $L1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, NN4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of wN4(B))
                if (!$N4.call(A, D) && D !== Q) $L1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = UN4(B, D)) || Z.enumerable
                })
        }
        return A
    }, LN4 = (A) => NN4($L1({}, "__esModule", {
        value: !0
    }), A), nZ2 = {};
    qN4(nZ2, {
        AWSSDKSigV4Signer: () => TN4,
        AwsSdkSigV4ASigner: () => SN4,
        AwsSdkSigV4Signer: () => H30,
        NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => jN4,
        NODE_SIGV4A_CONFIG_OPTIONS: () => _N4,
        getBearerTokenEnvKey: () => aZ2,
        resolveAWSSDKSigV4Config: () => vN4,
        resolveAwsSdkSigV4AConfig: () => kN4,
        resolveAwsSdkSigV4Config: () => sZ2,
        validateSigningProperties: () => C30
    });
    tZ2.exports = LN4(nZ2);
    var MN4 = xV(),
        RN4 = xV(),
        uZ2 = IG((A) => RN4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        K30 = IG((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        ON4 = IG((A, B) => Math.abs(K30(B).getTime() - A) >= 300000, "isClockSkewed"),
        mZ2 = IG((A, B) => {
            let Q = Date.parse(A);
            if (ON4(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        j81 = IG((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        C30 = IG(async (A) => {
            let B = j81("context", A.context),
                Q = j81("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await j81("signer", Q.signer)(Z),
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
        H30 = class {
            static {
                IG(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!MN4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await C30(Q),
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
                    signingDate: K30(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? uZ2(B.$response);
                    if (Q) {
                        let Z = j81("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = mZ2(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = uZ2(A);
                if (Q) {
                    let Z = j81("config", B.config);
                    Z.systemClockOffset = mZ2(Q, Z.systemClockOffset)
                }
            }
        },
        TN4 = H30,
        PN4 = xV(),
        SN4 = class extends H30 {
            static {
                IG(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!PN4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await C30(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: K30(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        dZ2 = IG((A) => typeof A === "string" && A.length > 0 ? A.split(",").map((B) => B.trim()) : [], "getArrayForCommaSeparatedString"),
        aZ2 = IG((A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`, "getBearerTokenEnvKey"),
        cZ2 = "AWS_AUTH_SCHEME_PREFERENCE",
        lZ2 = "auth_scheme_preference",
        jN4 = {
            environmentVariableSelector: IG((A, B) => {
                if (B?.signingName) {
                    if (aZ2(B.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(cZ2 in A)) return;
                return dZ2(A[cZ2])
            }, "environmentVariableSelector"),
            configFileSelector: IG((A) => {
                if (!(lZ2 in A)) return;
                return dZ2(A[lZ2])
            }, "configFileSelector"),
            default: []
        },
        yN4 = CB(),
        pZ2 = Z9(),
        kN4 = IG((A) => {
            return A.sigv4aSigningRegionSet = yN4.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        _N4 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new pZ2.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new pZ2.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        xN4 = aw(),
        Qu = CB(),
        iZ2 = gZ2(),
        sZ2 = IG((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = rZ2(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = oZ2(A, J);
                    if (Q && !X.attributed) Z = IG(async (V) => X(V).then((K) => xN4.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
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
            if (A.signer) I = Qu.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = IG(() => Qu.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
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
                return new(A.signerConstructor || iZ2.SignatureV4)(K)
            }), "signer");
            else I = IG(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await Qu.normalizeProvider(A.region)(),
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
                return new(A.signerConstructor || iZ2.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        vN4 = sZ2;

    function rZ2(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = Qu.memoizeIdentityProvider(B, Qu.isIdentityExpired, Qu.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = Qu.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = IG(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    IG(rZ2, "normalizeCredentialProvider");

    function oZ2(A, B) {
        if (B.configBound) return B;
        let Q = IG(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    IG(oZ2, "bindCallerConfig")
});
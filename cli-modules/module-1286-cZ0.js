var cZ0 = E((d$5, qC2) => {
    var {
        defineProperty: jM1,
        getOwnPropertyDescriptor: tb4,
        getOwnPropertyNames: eb4
    } = Object, Af4 = Object.prototype.hasOwnProperty, JG = (A, B) => jM1(A, "name", {
        value: B,
        configurable: !0
    }), Bf4 = (A, B) => {
        for (var Q in B) jM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qf4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of eb4(B))
                if (!Af4.call(A, D) && D !== Q) jM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = tb4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zf4 = (A) => Qf4(jM1({}, "__esModule", {
        value: !0
    }), A), zC2 = {};
    Bf4(zC2, {
        AWSSDKSigV4Signer: () => If4,
        AwsSdkSigV4ASigner: () => Wf4,
        AwsSdkSigV4Signer: () => dZ0,
        NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => Jf4,
        NODE_SIGV4A_CONFIG_OPTIONS: () => Kf4,
        getBearerTokenEnvKey: () => EC2,
        resolveAWSSDKSigV4Config: () => Hf4,
        resolveAwsSdkSigV4AConfig: () => Vf4,
        resolveAwsSdkSigV4Config: () => UC2,
        validateSigningProperties: () => mZ0
    });
    qC2.exports = Zf4(zC2);
    var Df4 = TC(),
        Gf4 = TC(),
        WC2 = JG((A) => Gf4.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        uZ0 = JG((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        Ff4 = JG((A, B) => Math.abs(uZ0(B).getTime() - A) >= 300000, "isClockSkewed"),
        JC2 = JG((A, B) => {
            let Q = Date.parse(A);
            if (Ff4(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        e81 = JG((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        mZ0 = JG(async (A) => {
            let B = e81("context", A.context),
                Q = e81("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await e81("signer", Q.signer)(Z),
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
        dZ0 = class {
            static {
                JG(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!Df4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await mZ0(Q),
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
                    signingDate: uZ0(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? WC2(B.$response);
                    if (Q) {
                        let Z = e81("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = JC2(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = WC2(A);
                if (Q) {
                    let Z = e81("config", B.config);
                    Z.systemClockOffset = JC2(Q, Z.systemClockOffset)
                }
            }
        },
        If4 = dZ0,
        Yf4 = TC(),
        Wf4 = class extends dZ0 {
            static {
                JG(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!Yf4.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await mZ0(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: uZ0(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        XC2 = JG((A) => typeof A === "string" && A.length > 0 ? A.split(",").map((B) => B.trim()) : [], "getArrayForCommaSeparatedString"),
        EC2 = JG((A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`, "getBearerTokenEnvKey"),
        VC2 = "AWS_AUTH_SCHEME_PREFERENCE",
        KC2 = "auth_scheme_preference",
        Jf4 = {
            environmentVariableSelector: JG((A, B) => {
                if (B?.signingName) {
                    if (EC2(B.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(VC2 in A)) return;
                return XC2(A[VC2])
            }, "environmentVariableSelector"),
            configFileSelector: JG((A) => {
                if (!(KC2 in A)) return;
                return XC2(A[KC2])
            }, "configFileSelector"),
            default: []
        },
        Xf4 = CB(),
        CC2 = Z9(),
        Vf4 = JG((A) => {
            return A.sigv4aSigningRegionSet = Xf4.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        Kf4 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new CC2.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new CC2.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        Cf4 = ZE(),
        Xu = CB(),
        HC2 = YC2(),
        UC2 = JG((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = wC2(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = $C2(A, J);
                    if (Q && !X.attributed) Z = JG(async (V) => X(V).then((K) => Cf4.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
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
            if (A.signer) I = Xu.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = JG(() => Xu.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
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
                return new(A.signerConstructor || HC2.SignatureV4)(K)
            }), "signer");
            else I = JG(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await Xu.normalizeProvider(A.region)(),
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
                return new(A.signerConstructor || HC2.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        Hf4 = UC2;

    function wC2(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = Xu.memoizeIdentityProvider(B, Xu.isIdentityExpired, Xu.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = Xu.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = JG(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    JG(wC2, "normalizeCredentialProvider");

    function $C2(A, B) {
        if (B.configBound) return B;
        let Q = JG(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    JG($C2, "bindCallerConfig")
});
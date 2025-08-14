var Ea1 = E((je8, R9A) => {
    var {
        defineProperty: qC1,
        getOwnPropertyDescriptor: jl9,
        getOwnPropertyNames: yl9
    } = Object, kl9 = Object.prototype.hasOwnProperty, iD = (A, B) => qC1(A, "name", {
        value: B,
        configurable: !0
    }), _l9 = (A, B) => {
        for (var Q in B) qC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, xl9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of yl9(B))
                if (!kl9.call(A, D) && D !== Q) qC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = jl9(B, D)) || Z.enumerable
                })
        }
        return A
    }, vl9 = (A) => xl9(qC1({}, "__esModule", {
        value: !0
    }), A), $9A = {};
    _l9($9A, {
        AWSSDKSigV4Signer: () => gl9,
        AwsSdkSigV4ASigner: () => ml9,
        AwsSdkSigV4Signer: () => za1,
        NODE_AUTH_SCHEME_PREFERENCE_OPTIONS: () => dl9,
        NODE_SIGV4A_CONFIG_OPTIONS: () => pl9,
        getBearerTokenEnvKey: () => q9A,
        resolveAWSSDKSigV4Config: () => nl9,
        resolveAwsSdkSigV4AConfig: () => ll9,
        resolveAwsSdkSigV4Config: () => N9A,
        validateSigningProperties: () => Ha1
    });
    R9A.exports = vl9($9A);
    var bl9 = VV(),
        fl9 = VV(),
        K9A = iD((A) => fl9.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        Ca1 = iD((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        hl9 = iD((A, B) => Math.abs(Ca1(B).getTime() - A) >= 300000, "isClockSkewed"),
        C9A = iD((A, B) => {
            let Q = Date.parse(A);
            if (hl9(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        C91 = iD((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        Ha1 = iD(async (A) => {
            let B = C91("context", A.context),
                Q = C91("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await C91("signer", Q.signer)(Z),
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
        za1 = class {
            static {
                iD(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!bl9.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await Ha1(Q),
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
                    signingDate: Ca1(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? K9A(B.$response);
                    if (Q) {
                        let Z = C91("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = C9A(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = K9A(A);
                if (Q) {
                    let Z = C91("config", B.config);
                    Z.systemClockOffset = C9A(Q, Z.systemClockOffset)
                }
            }
        },
        gl9 = za1,
        ul9 = VV(),
        ml9 = class extends za1 {
            static {
                iD(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!ul9.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await Ha1(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: Ca1(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        H9A = iD((A) => typeof A === "string" && A.length > 0 ? A.split(",").map((B) => B.trim()) : [], "getArrayForCommaSeparatedString"),
        q9A = iD((A) => `AWS_BEARER_TOKEN_${A.replace(/[\s-]/g,"_").toUpperCase()}`, "getBearerTokenEnvKey"),
        z9A = "AWS_AUTH_SCHEME_PREFERENCE",
        E9A = "auth_scheme_preference",
        dl9 = {
            environmentVariableSelector: iD((A, B) => {
                if (B?.signingName) {
                    if (q9A(B.signingName) in A) return ["httpBearerAuth"]
                }
                if (!(z9A in A)) return;
                return H9A(A[z9A])
            }, "environmentVariableSelector"),
            configFileSelector: iD((A) => {
                if (!(E9A in A)) return;
                return H9A(A[E9A])
            }, "configFileSelector"),
            default: []
        },
        cl9 = CB(),
        U9A = Z9(),
        ll9 = iD((A) => {
            return A.sigv4aSigningRegionSet = cl9.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        pl9 = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new U9A.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new U9A.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        il9 = Ww(),
        wh = CB(),
        w9A = V9A(),
        N9A = iD((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = L9A(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = M9A(A, J);
                    if (Q && !X.attributed) Z = iD(async (V) => X(V).then((K) => il9.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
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
            if (A.signer) I = wh.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = iD(() => wh.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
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
                return new(A.signerConstructor || w9A.SignatureV4)(K)
            }), "signer");
            else I = iD(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await wh.normalizeProvider(A.region)(),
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
                return new(A.signerConstructor || w9A.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        nl9 = N9A;

    function L9A(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = wh.memoizeIdentityProvider(B, wh.isIdentityExpired, wh.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = wh.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = iD(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    iD(L9A, "normalizeCredentialProvider");

    function M9A(A, B) {
        if (B.configBound) return B;
        let Q = iD(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    iD(M9A, "bindCallerConfig")
});
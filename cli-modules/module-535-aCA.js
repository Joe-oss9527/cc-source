var aCA = E((iB5, nCA) => {
    var {
        defineProperty: kz1,
        getOwnPropertyDescriptor: sJQ,
        getOwnPropertyNames: rJQ
    } = Object, oJQ = Object.prototype.hasOwnProperty, $Y = (A, B) => kz1(A, "name", {
        value: B,
        configurable: !0
    }), tJQ = (A, B) => {
        for (var Q in B) kz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, eJQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of rJQ(B))
                if (!oJQ.call(A, D) && D !== Q) kz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = sJQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, AXQ = (A) => eJQ(kz1({}, "__esModule", {
        value: !0
    }), A), cCA = {};
    tJQ(cCA, {
        AWSSDKSigV4Signer: () => DXQ,
        AwsSdkSigV4ASigner: () => FXQ,
        AwsSdkSigV4Signer: () => Mt1,
        NODE_SIGV4A_CONFIG_OPTIONS: () => WXQ,
        resolveAWSSDKSigV4Config: () => XXQ,
        resolveAwsSdkSigV4AConfig: () => YXQ,
        resolveAwsSdkSigV4Config: () => lCA,
        validateSigningProperties: () => Lt1
    });
    nCA.exports = AXQ(cCA);
    var BXQ = e91(),
        QXQ = e91(),
        gCA = $Y((A) => QXQ.HttpResponse.isInstance(A) ? A.headers?.date ?? A.headers?.Date : void 0, "getDateHeader"),
        Nt1 = $Y((A) => new Date(Date.now() + A), "getSkewCorrectedDate"),
        ZXQ = $Y((A, B) => Math.abs(Nt1(B).getTime() - A) >= 300000, "isClockSkewed"),
        uCA = $Y((A, B) => {
            let Q = Date.parse(A);
            if (ZXQ(Q, B)) return Q - Date.now();
            return B
        }, "getUpdatedSystemClockOffset"),
        AQ1 = $Y((A, B) => {
            if (!B) throw new Error(`Property \`${A}\` is not resolved for AWS SDK SigV4Auth`);
            return B
        }, "throwSigningPropertyError"),
        Lt1 = $Y(async (A) => {
            let B = AQ1("context", A.context),
                Q = AQ1("config", A.config),
                Z = B.endpointV2?.properties?.authSchemes?.[0],
                G = await AQ1("signer", Q.signer)(Z),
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
        Mt1 = class {
            static {
                $Y(this, "AwsSdkSigV4Signer")
            }
            async sign(A, B, Q) {
                if (!BXQ.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let Z = await Lt1(Q),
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
                    signingDate: Nt1(D.systemClockOffset),
                    signingRegion: F,
                    signingService: I
                })
            }
            errorHandler(A) {
                return (B) => {
                    let Q = B.ServerTime ?? gCA(B.$response);
                    if (Q) {
                        let Z = AQ1("config", A.config),
                            D = Z.systemClockOffset;
                        if (Z.systemClockOffset = uCA(Q, Z.systemClockOffset), Z.systemClockOffset !== D && B.$metadata) B.$metadata.clockSkewCorrected = !0
                    }
                    throw B
                }
            }
            successHandler(A, B) {
                let Q = gCA(A);
                if (Q) {
                    let Z = AQ1("config", B.config);
                    Z.systemClockOffset = uCA(Q, Z.systemClockOffset)
                }
            }
        },
        DXQ = Mt1,
        GXQ = e91(),
        FXQ = class extends Mt1 {
            static {
                $Y(this, "AwsSdkSigV4ASigner")
            }
            async sign(A, B, Q) {
                if (!GXQ.HttpRequest.isInstance(A)) throw new Error("The request is not an instance of `HttpRequest` and cannot be signed");
                let {
                    config: Z,
                    signer: D,
                    signingRegion: G,
                    signingRegionSet: F,
                    signingName: I
                } = await Lt1(Q), W = (await Z.sigv4aSigningRegionSet?.() ?? F ?? [G]).join(",");
                return await D.sign(A, {
                    signingDate: Nt1(Z.systemClockOffset),
                    signingRegion: W,
                    signingService: I
                })
            }
        },
        IXQ = CB(),
        mCA = Z9(),
        YXQ = $Y((A) => {
            return A.sigv4aSigningRegionSet = IXQ.normalizeProvider(A.sigv4aSigningRegionSet), A
        }, "resolveAwsSdkSigV4AConfig"),
        WXQ = {
            environmentVariableSelector(A) {
                if (A.AWS_SIGV4A_SIGNING_REGION_SET) return A.AWS_SIGV4A_SIGNING_REGION_SET.split(",").map((B) => B.trim());
                throw new mCA.ProviderError("AWS_SIGV4A_SIGNING_REGION_SET not set in env.", {
                    tryNextLink: !0
                })
            },
            configFileSelector(A) {
                if (A.sigv4a_signing_region_set) return (A.sigv4a_signing_region_set ?? "").split(",").map((B) => B.trim());
                throw new mCA.ProviderError("sigv4a_signing_region_set not set in profile.", {
                    tryNextLink: !0
                })
            },
            default: void 0
        },
        JXQ = jN(),
        _h = CB(),
        dCA = hCA(),
        lCA = $Y((A) => {
            let B = A.credentials,
                Q = !!A.credentials,
                Z = void 0;
            Object.defineProperty(A, "credentials", {
                set(W) {
                    if (W && W !== B && W !== Z) Q = !0;
                    B = W;
                    let J = pCA(A, {
                            credentials: B,
                            credentialDefaultProvider: A.credentialDefaultProvider
                        }),
                        X = iCA(A, J);
                    if (Q && !X.attributed) Z = $Y(async (V) => X(V).then((K) => JXQ.setCredentialFeature(K, "CREDENTIALS_CODE", "e")), "resolvedCredentials"), Z.memoized = X.memoized, Z.configBound = X.configBound, Z.attributed = !0;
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
            if (A.signer) I = _h.normalizeProvider(A.signer);
            else if (A.regionInfoProvider) I = $Y(() => _h.normalizeProvider(A.region)().then(async (W) => [await A.regionInfoProvider(W, {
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
                return new(A.signerConstructor || dCA.SignatureV4)(K)
            }), "signer");
            else I = $Y(async (W) => {
                W = Object.assign({}, {
                    name: "sigv4",
                    signingName: A.signingName || A.defaultSigningName,
                    signingRegion: await _h.normalizeProvider(A.region)(),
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
                return new(A.signerConstructor || dCA.SignatureV4)(V)
            }, "signer");
            return Object.assign(A, {
                systemClockOffset: G,
                signingEscapePath: D,
                signer: I
            })
        }, "resolveAwsSdkSigV4Config"),
        XXQ = lCA;

    function pCA(A, {
        credentials: B,
        credentialDefaultProvider: Q
    }) {
        let Z;
        if (B)
            if (!B?.memoized) Z = _h.memoizeIdentityProvider(B, _h.isIdentityExpired, _h.doesIdentityRequireRefresh);
            else Z = B;
        else if (Q) Z = _h.normalizeProvider(Q(Object.assign({}, A, {
            parentClientConfig: A
        })));
        else Z = $Y(async () => {
            throw new Error("@aws-sdk/core::resolveAwsSdkSigV4Config - `credentials` not provided and no credentialDefaultProvider was configured.")
        }, "credentialsProvider");
        return Z.memoized = !0, Z
    }
    $Y(pCA, "normalizeCredentialProvider");

    function iCA(A, B) {
        if (B.configBound) return B;
        let Q = $Y(async (Z) => B({
            ...Z,
            callerClientConfig: A
        }), "fn");
        return Q.memoized = B.memoized, Q.configBound = !0, Q
    }
    $Y(iCA, "bindCallerConfig")
});
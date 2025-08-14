var P6 = E((d15, h6A) => {
    var {
        defineProperty: sC1,
        getOwnPropertyDescriptor: tr9,
        getOwnPropertyNames: er9
    } = Object, Ao9 = Object.prototype.hasOwnProperty, Bz = (A, B) => sC1(A, "name", {
        value: B,
        configurable: !0
    }), Bo9 = (A, B) => {
        for (var Q in B) sC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Qo9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of er9(B))
                if (!Ao9.call(A, D) && D !== Q) sC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = tr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Zo9 = (A) => Qo9(sC1({}, "__esModule", {
        value: !0
    }), A), _6A = {};
    Bo9(_6A, {
        endpointMiddleware: () => b6A,
        endpointMiddlewareOptions: () => f6A,
        getEndpointFromInstructions: () => x6A,
        getEndpointPlugin: () => Co9,
        resolveEndpointConfig: () => zo9,
        resolveEndpointRequiredConfig: () => Eo9,
        resolveParams: () => v6A,
        toEndpointV1: () => As1
    });
    h6A.exports = Zo9(_6A);
    var Do9 = Bz(async (A) => {
            let B = A?.Bucket || "";
            if (typeof A.Bucket === "string") A.Bucket = B.replace(/#/g, encodeURIComponent("#")).replace(/\?/g, encodeURIComponent("?"));
            if (Wo9(B)) {
                if (A.ForcePathStyle === !0) throw new Error("Path-style addressing cannot be used with ARN buckets")
            } else if (!Yo9(B) || B.indexOf(".") !== -1 && !String(A.Endpoint).startsWith("http:") || B.toLowerCase() !== B || B.length < 3) A.ForcePathStyle = !0;
            if (A.DisableMultiRegionAccessPoints) A.disableMultiRegionAccessPoints = !0, A.DisableMRAP = !0;
            return A
        }, "resolveParamsForS3"),
        Go9 = /^[a-z0-9][a-z0-9\.\-]{1,61}[a-z0-9]$/,
        Fo9 = /(\d+\.){3}\d+/,
        Io9 = /\.\./,
        Yo9 = Bz((A) => Go9.test(A) && !Fo9.test(A) && !Io9.test(A), "isDnsCompatibleBucketName"),
        Wo9 = Bz((A) => {
            let [B, Q, Z, , , D] = A.split(":"), G = B === "arn" && A.split(":").length >= 6, F = Boolean(G && Q && Z && D);
            if (G && !F) throw new Error(`Invalid ARN: ${A} was an invalid ARN.`);
            return F
        }, "isArnBucketName"),
        Jo9 = Bz((A, B, Q) => {
            let Z = Bz(async () => {
                let D = Q[A] ?? Q[B];
                if (typeof D === "function") return D();
                return D
            }, "configProvider");
            if (A === "credentialScope" || B === "CredentialScope") return async () => {
                let D = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
                return D?.credentialScope ?? D?.CredentialScope
            };
            if (A === "accountId" || B === "AccountId") return async () => {
                let D = typeof Q.credentials === "function" ? await Q.credentials() : Q.credentials;
                return D?.accountId ?? D?.AccountId
            };
            if (A === "endpoint" || B === "endpoint") return async () => {
                let D = await Z();
                if (D && typeof D === "object") {
                    if ("url" in D) return D.url.href;
                    if ("hostname" in D) {
                        let {
                            protocol: G,
                            hostname: F,
                            port: I,
                            path: Y
                        } = D;
                        return `${G}//${F}${I?":"+I:""}${Y}`
                    }
                }
                return D
            };
            return Z
        }, "createConfigValueProvider"),
        Xo9 = ea1(),
        k6A = VD(),
        As1 = Bz((A) => {
            if (typeof A === "object") {
                if ("url" in A) return k6A.parseUrl(A.url);
                return A
            }
            return k6A.parseUrl(A)
        }, "toEndpointV1"),
        x6A = Bz(async (A, B, Q, Z) => {
            if (!Q.endpoint) {
                let F;
                if (Q.serviceConfiguredEndpoint) F = await Q.serviceConfiguredEndpoint();
                else F = await Xo9.getEndpointFromConfig(Q.serviceId);
                if (F) Q.endpoint = () => Promise.resolve(As1(F))
            }
            let D = await v6A(A, B, Q);
            if (typeof Q.endpointProvider !== "function") throw new Error("config.endpointProvider is not set.");
            return Q.endpointProvider(D, Z)
        }, "getEndpointFromInstructions"),
        v6A = Bz(async (A, B, Q) => {
            let Z = {},
                D = B?.getEndpointParameterInstructions?.() || {};
            for (let [G, F] of Object.entries(D)) switch (F.type) {
                case "staticContextParams":
                    Z[G] = F.value;
                    break;
                case "contextParams":
                    Z[G] = A[F.name];
                    break;
                case "clientContextParams":
                case "builtInParams":
                    Z[G] = await Jo9(F.name, G, Q)();
                    break;
                case "operationContextParams":
                    Z[G] = F.get(A);
                    break;
                default:
                    throw new Error("Unrecognized endpoint parameter instruction: " + JSON.stringify(F))
            }
            if (Object.keys(D).length === 0) Object.assign(Z, Q);
            if (String(Q.serviceId).toLowerCase() === "s3") await Do9(Z);
            return Z
        }, "resolveParams"),
        Vo9 = CB(),
        aC1 = C5(),
        b6A = Bz(({
            config: A,
            instructions: B
        }) => {
            return (Q, Z) => async (D) => {
                if (A.endpoint) Vo9.setFeature(Z, "ENDPOINT_OVERRIDE", "N");
                let G = await x6A(D.input, {
                    getEndpointParameterInstructions() {
                        return B
                    }
                }, {
                    ...A
                }, Z);
                Z.endpointV2 = G, Z.authSchemes = G.properties?.authSchemes;
                let F = Z.authSchemes?.[0];
                if (F) {
                    Z.signing_region = F.signingRegion, Z.signing_service = F.signingName;
                    let Y = aC1.getSmithyContext(Z)?.selectedHttpAuthScheme?.httpAuthOption;
                    if (Y) Y.signingProperties = Object.assign(Y.signingProperties || {}, {
                        signing_region: F.signingRegion,
                        signingRegion: F.signingRegion,
                        signing_service: F.signingName,
                        signingName: F.signingName,
                        signingRegionSet: F.signingRegionSet
                    }, F.properties)
                }
                return Q({
                    ...D
                })
            }
        }, "endpointMiddleware"),
        Ko9 = y3(),
        f6A = {
            step: "serialize",
            tags: ["ENDPOINT_PARAMETERS", "ENDPOINT_V2", "ENDPOINT"],
            name: "endpointV2Middleware",
            override: !0,
            relation: "before",
            toMiddleware: Ko9.serializerMiddlewareOption.name
        },
        Co9 = Bz((A, B) => ({
            applyToStack: (Q) => {
                Q.addRelativeTo(b6A({
                    config: A,
                    instructions: B
                }), f6A)
            }
        }), "getEndpointPlugin"),
        Ho9 = ea1(),
        zo9 = Bz((A) => {
            let B = A.tls ?? !0,
                {
                    endpoint: Q,
                    useDualstackEndpoint: Z,
                    useFipsEndpoint: D
                } = A,
                G = Q != null ? async () => As1(await aC1.normalizeProvider(Q)()): void 0, I = Object.assign(A, {
                    endpoint: G,
                    tls: B,
                    isCustomEndpoint: !!Q,
                    useDualstackEndpoint: aC1.normalizeProvider(Z ?? !1),
                    useFipsEndpoint: aC1.normalizeProvider(D ?? !1)
                }), Y = void 0;
            return I.serviceConfiguredEndpoint = async () => {
                if (A.serviceId && !Y) Y = Ho9.getEndpointFromConfig(A.serviceId);
                return Y
            }, I
        }, "resolveEndpointConfig"),
        Eo9 = Bz((A) => {
            let {
                endpoint: B
            } = A;
            if (B === void 0) A.endpoint = async () => {
                throw new Error("@smithy/middleware-endpoint: (default endpointRuleSet) endpoint is not set - you must configure an endpoint.")
            };
            return A
        }, "resolveEndpointRequiredConfig")
});
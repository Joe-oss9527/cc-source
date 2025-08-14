var H4 = E((M15, q4A) => {
    var {
        defineProperty: vC1,
        getOwnPropertyDescriptor: ka9,
        getOwnPropertyNames: _a9
    } = Object, xa9 = Object.prototype.hasOwnProperty, Xw = (A, B) => vC1(A, "name", {
        value: B,
        configurable: !0
    }), va9 = (A, B) => {
        for (var Q in B) vC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, ba9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of _a9(B))
                if (!xa9.call(A, D) && D !== Q) vC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = ka9(B, D)) || Z.enumerable
                })
        }
        return A
    }, fa9 = (A) => ba9(vC1({}, "__esModule", {
        value: !0
    }), A), K4A = {};
    va9(K4A, {
        CONFIG_USE_DUALSTACK_ENDPOINT: () => H4A,
        CONFIG_USE_FIPS_ENDPOINT: () => E4A,
        DEFAULT_USE_DUALSTACK_ENDPOINT: () => ha9,
        DEFAULT_USE_FIPS_ENDPOINT: () => ua9,
        ENV_USE_DUALSTACK_ENDPOINT: () => C4A,
        ENV_USE_FIPS_ENDPOINT: () => z4A,
        NODE_REGION_CONFIG_FILE_OPTIONS: () => ia9,
        NODE_REGION_CONFIG_OPTIONS: () => pa9,
        NODE_USE_DUALSTACK_ENDPOINT_CONFIG_OPTIONS: () => ga9,
        NODE_USE_FIPS_ENDPOINT_CONFIG_OPTIONS: () => ma9,
        REGION_ENV_NAME: () => U4A,
        REGION_INI_NAME: () => w4A,
        getRegionInfo: () => oa9,
        resolveCustomEndpointsConfig: () => da9,
        resolveEndpointsConfig: () => la9,
        resolveRegionConfig: () => na9
    });
    q4A.exports = fa9(K4A);
    var Ry = J4A(),
        C4A = "AWS_USE_DUALSTACK_ENDPOINT",
        H4A = "use_dualstack_endpoint",
        ha9 = !1,
        ga9 = {
            environmentVariableSelector: (A) => Ry.booleanSelector(A, C4A, Ry.SelectorType.ENV),
            configFileSelector: (A) => Ry.booleanSelector(A, H4A, Ry.SelectorType.CONFIG),
            default: !1
        },
        z4A = "AWS_USE_FIPS_ENDPOINT",
        E4A = "use_fips_endpoint",
        ua9 = !1,
        ma9 = {
            environmentVariableSelector: (A) => Ry.booleanSelector(A, z4A, Ry.SelectorType.ENV),
            configFileSelector: (A) => Ry.booleanSelector(A, E4A, Ry.SelectorType.CONFIG),
            default: !1
        },
        xC1 = C5(),
        da9 = Xw((A) => {
            let {
                tls: B,
                endpoint: Q,
                urlParser: Z,
                useDualstackEndpoint: D
            } = A;
            return Object.assign(A, {
                tls: B ?? !0,
                endpoint: xC1.normalizeProvider(typeof Q === "string" ? Z(Q) : Q),
                isCustomEndpoint: !0,
                useDualstackEndpoint: xC1.normalizeProvider(D ?? !1)
            })
        }, "resolveCustomEndpointsConfig"),
        ca9 = Xw(async (A) => {
            let {
                tls: B = !0
            } = A, Q = await A.region();
            if (!new RegExp(/^([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9])$/).test(Q)) throw new Error("Invalid region in client config");
            let D = await A.useDualstackEndpoint(),
                G = await A.useFipsEndpoint(),
                {
                    hostname: F
                } = await A.regionInfoProvider(Q, {
                    useDualstackEndpoint: D,
                    useFipsEndpoint: G
                }) ?? {};
            if (!F) throw new Error("Cannot resolve hostname from client config");
            return A.urlParser(`${B?"https:":"http:"}//${F}`)
        }, "getEndpointFromRegion"),
        la9 = Xw((A) => {
            let B = xC1.normalizeProvider(A.useDualstackEndpoint ?? !1),
                {
                    endpoint: Q,
                    useFipsEndpoint: Z,
                    urlParser: D,
                    tls: G
                } = A;
            return Object.assign(A, {
                tls: G ?? !0,
                endpoint: Q ? xC1.normalizeProvider(typeof Q === "string" ? D(Q) : Q) : () => ca9({
                    ...A,
                    useDualstackEndpoint: B,
                    useFipsEndpoint: Z
                }),
                isCustomEndpoint: !!Q,
                useDualstackEndpoint: B
            })
        }, "resolveEndpointsConfig"),
        U4A = "AWS_REGION",
        w4A = "region",
        pa9 = {
            environmentVariableSelector: (A) => A[U4A],
            configFileSelector: (A) => A[w4A],
            default: () => {
                throw new Error("Region is missing")
            }
        },
        ia9 = {
            preferredFile: "credentials"
        },
        $4A = Xw((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        X4A = Xw((A) => $4A(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        na9 = Xw((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: async () => {
                    if (typeof B === "string") return X4A(B);
                    let Z = await B();
                    return X4A(Z)
                },
                useFipsEndpoint: async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if ($4A(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }
            })
        }, "resolveRegionConfig"),
        V4A = Xw((A = [], {
            useFipsEndpoint: B,
            useDualstackEndpoint: Q
        }) => A.find(({
            tags: Z
        }) => B === Z.includes("fips") && Q === Z.includes("dualstack"))?.hostname, "getHostnameFromVariants"),
        aa9 = Xw((A, {
            regionHostname: B,
            partitionHostname: Q
        }) => B ? B : Q ? Q.replace("{region}", A) : void 0, "getResolvedHostname"),
        sa9 = Xw((A, {
            partitionHash: B
        }) => Object.keys(B || {}).find((Q) => B[Q].regions.includes(A)) ?? "aws", "getResolvedPartition"),
        ra9 = Xw((A, {
            signingRegion: B,
            regionRegex: Q,
            useFipsEndpoint: Z
        }) => {
            if (B) return B;
            else if (Z) {
                let D = Q.replace("\\\\", "\\").replace(/^\^/g, "\\.").replace(/\$$/g, "\\."),
                    G = A.match(D);
                if (G) return G[0].slice(1, -1)
            }
        }, "getResolvedSigningRegion"),
        oa9 = Xw((A, {
            useFipsEndpoint: B = !1,
            useDualstackEndpoint: Q = !1,
            signingService: Z,
            regionHash: D,
            partitionHash: G
        }) => {
            let F = sa9(A, {
                    partitionHash: G
                }),
                I = A in D ? A : G[F]?.endpoint ?? A,
                Y = {
                    useFipsEndpoint: B,
                    useDualstackEndpoint: Q
                },
                W = V4A(D[I]?.variants, Y),
                J = V4A(G[F]?.variants, Y),
                X = aa9(I, {
                    regionHostname: W,
                    partitionHostname: J
                });
            if (X === void 0) throw new Error(`Endpoint resolution failed for: ${{resolvedRegion:I,useFipsEndpoint:B,useDualstackEndpoint:Q}}`);
            let V = ra9(X, {
                signingRegion: D[I]?.signingRegion,
                regionRegex: G[F].regionRegex,
                useFipsEndpoint: B
            });
            return {
                partition: F,
                signingService: Z,
                hostname: X,
                ...V && {
                    signingRegion: V
                },
                ...D[I]?.signingService && {
                    signingService: D[I].signingService
                }
            }
        }, "getRegionInfo")
});
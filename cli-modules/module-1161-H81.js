var H81 = E((Sz5, L92) => {
    var {
        defineProperty: TN1,
        getOwnPropertyDescriptor: SV4,
        getOwnPropertyNames: jV4
    } = Object, yV4 = Object.prototype.hasOwnProperty, ML = (A, B) => TN1(A, "name", {
        value: B,
        configurable: !0
    }), kV4 = (A, B) => {
        for (var Q in B) TN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, _V4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of jV4(B))
                if (!yV4.call(A, D) && D !== Q) TN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = SV4(B, D)) || Z.enumerable
                })
        }
        return A
    }, xV4 = (A) => _V4(TN1({}, "__esModule", {
        value: !0
    }), A), w92 = {};
    kV4(w92, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => hV4,
        NODE_REGION_CONFIG_OPTIONS: () => fV4,
        REGION_ENV_NAME: () => $92,
        REGION_INI_NAME: () => q92,
        getAwsRegionExtensionConfiguration: () => vV4,
        resolveAwsRegionExtensionConfiguration: () => bV4,
        resolveRegionConfig: () => gV4
    });
    L92.exports = xV4(w92);
    var vV4 = ML((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        bV4 = ML((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        $92 = "AWS_REGION",
        q92 = "region",
        fV4 = {
            environmentVariableSelector: ML((A) => A[$92], "environmentVariableSelector"),
            configFileSelector: ML((A) => A[q92], "configFileSelector"),
            default: ML(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        hV4 = {
            preferredFile: "credentials"
        },
        N92 = ML((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        U92 = ML((A) => N92(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        gV4 = ML((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: ML(async () => {
                    if (typeof B === "string") return U92(B);
                    let Z = await B();
                    return U92(Z)
                }, "region"),
                useFipsEndpoint: ML(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (N92(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
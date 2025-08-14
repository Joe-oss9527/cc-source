var KQ1 = E((N95, xEA) => {
    var {
        defineProperty: ez1,
        getOwnPropertyDescriptor: qHQ,
        getOwnPropertyNames: NHQ
    } = Object, LHQ = Object.prototype.hasOwnProperty, vN = (A, B) => ez1(A, "name", {
        value: B,
        configurable: !0
    }), MHQ = (A, B) => {
        for (var Q in B) ez1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, RHQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of NHQ(B))
                if (!LHQ.call(A, D) && D !== Q) ez1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = qHQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, OHQ = (A) => RHQ(ez1({}, "__esModule", {
        value: !0
    }), A), jEA = {};
    MHQ(jEA, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => jHQ,
        NODE_REGION_CONFIG_OPTIONS: () => SHQ,
        REGION_ENV_NAME: () => yEA,
        REGION_INI_NAME: () => kEA,
        getAwsRegionExtensionConfiguration: () => THQ,
        resolveAwsRegionExtensionConfiguration: () => PHQ,
        resolveRegionConfig: () => yHQ
    });
    xEA.exports = OHQ(jEA);
    var THQ = vN((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        PHQ = vN((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        yEA = "AWS_REGION",
        kEA = "region",
        SHQ = {
            environmentVariableSelector: vN((A) => A[yEA], "environmentVariableSelector"),
            configFileSelector: vN((A) => A[kEA], "configFileSelector"),
            default: vN(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        jHQ = {
            preferredFile: "credentials"
        },
        _EA = vN((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        SEA = vN((A) => _EA(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        yHQ = vN((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: vN(async () => {
                    if (typeof B === "string") return SEA(B);
                    let Z = await B();
                    return SEA(Z)
                }, "region"),
                useFipsEndpoint: vN(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (_EA(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
var k91 = E((p05, N7A) => {
    var {
        defineProperty: HH1,
        getOwnPropertyDescriptor: M2Q,
        getOwnPropertyNames: R2Q
    } = Object, O2Q = Object.prototype.hasOwnProperty, MN = (A, B) => HH1(A, "name", {
        value: B,
        configurable: !0
    }), T2Q = (A, B) => {
        for (var Q in B) HH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, P2Q = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of R2Q(B))
                if (!O2Q.call(A, D) && D !== Q) HH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = M2Q(B, D)) || Z.enumerable
                })
        }
        return A
    }, S2Q = (A) => P2Q(HH1({}, "__esModule", {
        value: !0
    }), A), U7A = {};
    T2Q(U7A, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => _2Q,
        NODE_REGION_CONFIG_OPTIONS: () => k2Q,
        REGION_ENV_NAME: () => w7A,
        REGION_INI_NAME: () => $7A,
        getAwsRegionExtensionConfiguration: () => j2Q,
        resolveAwsRegionExtensionConfiguration: () => y2Q,
        resolveRegionConfig: () => x2Q
    });
    N7A.exports = S2Q(U7A);
    var j2Q = MN((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        y2Q = MN((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        w7A = "AWS_REGION",
        $7A = "region",
        k2Q = {
            environmentVariableSelector: MN((A) => A[w7A], "environmentVariableSelector"),
            configFileSelector: MN((A) => A[$7A], "configFileSelector"),
            default: MN(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        _2Q = {
            preferredFile: "credentials"
        },
        q7A = MN((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        E7A = MN((A) => q7A(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        x2Q = MN((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: MN(async () => {
                    if (typeof B === "string") return E7A(B);
                    let Z = await B();
                    return E7A(Z)
                }, "region"),
                useFipsEndpoint: MN(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (q7A(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
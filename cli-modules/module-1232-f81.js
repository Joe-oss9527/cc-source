var f81 = E((pU5, FF2) => {
    var {
        defineProperty: _L1,
        getOwnPropertyDescriptor: QO4,
        getOwnPropertyNames: ZO4
    } = Object, DO4 = Object.prototype.hasOwnProperty, kL = (A, B) => _L1(A, "name", {
        value: B,
        configurable: !0
    }), GO4 = (A, B) => {
        for (var Q in B) _L1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, FO4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of ZO4(B))
                if (!DO4.call(A, D) && D !== Q) _L1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = QO4(B, D)) || Z.enumerable
                })
        }
        return A
    }, IO4 = (A) => FO4(_L1({}, "__esModule", {
        value: !0
    }), A), QF2 = {};
    GO4(QF2, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => XO4,
        NODE_REGION_CONFIG_OPTIONS: () => JO4,
        REGION_ENV_NAME: () => ZF2,
        REGION_INI_NAME: () => DF2,
        getAwsRegionExtensionConfiguration: () => YO4,
        resolveAwsRegionExtensionConfiguration: () => WO4,
        resolveRegionConfig: () => VO4
    });
    FF2.exports = IO4(QF2);
    var YO4 = kL((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        WO4 = kL((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        ZF2 = "AWS_REGION",
        DF2 = "region",
        JO4 = {
            environmentVariableSelector: kL((A) => A[ZF2], "environmentVariableSelector"),
            configFileSelector: kL((A) => A[DF2], "configFileSelector"),
            default: kL(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        XO4 = {
            preferredFile: "credentials"
        },
        GF2 = kL((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        BF2 = kL((A) => GF2(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        VO4 = kL((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: kL(async () => {
                    if (typeof B === "string") return BF2(B);
                    let Z = await B();
                    return BF2(Z)
                }, "region"),
                useFipsEndpoint: kL(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (GF2(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
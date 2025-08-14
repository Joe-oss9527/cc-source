var mM1 = E((qq5, Gz2) => {
    var {
        defineProperty: uM1,
        getOwnPropertyDescriptor: $g4,
        getOwnPropertyNames: qg4
    } = Object, Ng4 = Object.prototype.hasOwnProperty, gL = (A, B) => uM1(A, "name", {
        value: B,
        configurable: !0
    }), Lg4 = (A, B) => {
        for (var Q in B) uM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Mg4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of qg4(B))
                if (!Ng4.call(A, D) && D !== Q) uM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = $g4(B, D)) || Z.enumerable
                })
        }
        return A
    }, Rg4 = (A) => Mg4(uM1({}, "__esModule", {
        value: !0
    }), A), Bz2 = {};
    Lg4(Bz2, {
        NODE_REGION_CONFIG_FILE_OPTIONS: () => Sg4,
        NODE_REGION_CONFIG_OPTIONS: () => Pg4,
        REGION_ENV_NAME: () => Qz2,
        REGION_INI_NAME: () => Zz2,
        getAwsRegionExtensionConfiguration: () => Og4,
        resolveAwsRegionExtensionConfiguration: () => Tg4,
        resolveRegionConfig: () => jg4
    });
    Gz2.exports = Rg4(Bz2);
    var Og4 = gL((A) => {
            return {
                setRegion(B) {
                    A.region = B
                },
                region() {
                    return A.region
                }
            }
        }, "getAwsRegionExtensionConfiguration"),
        Tg4 = gL((A) => {
            return {
                region: A.region()
            }
        }, "resolveAwsRegionExtensionConfiguration"),
        Qz2 = "AWS_REGION",
        Zz2 = "region",
        Pg4 = {
            environmentVariableSelector: gL((A) => A[Qz2], "environmentVariableSelector"),
            configFileSelector: gL((A) => A[Zz2], "configFileSelector"),
            default: gL(() => {
                throw new Error("Region is missing")
            }, "default")
        },
        Sg4 = {
            preferredFile: "credentials"
        },
        Dz2 = gL((A) => typeof A === "string" && (A.startsWith("fips-") || A.endsWith("-fips")), "isFipsRegion"),
        Az2 = gL((A) => Dz2(A) ? ["fips-aws-global", "aws-fips"].includes(A) ? "us-east-1" : A.replace(/fips-(dkr-|prod-)?|-fips/, "") : A, "getRealRegion"),
        jg4 = gL((A) => {
            let {
                region: B,
                useFipsEndpoint: Q
            } = A;
            if (!B) throw new Error("Region is missing");
            return Object.assign(A, {
                region: gL(async () => {
                    if (typeof B === "string") return Az2(B);
                    let Z = await B();
                    return Az2(Z)
                }, "region"),
                useFipsEndpoint: gL(async () => {
                    let Z = typeof B === "string" ? B : await B();
                    if (Dz2(Z)) return !0;
                    return typeof Q !== "function" ? Promise.resolve(!!Q) : Q()
                }, "useFipsEndpoint")
            })
        }, "resolveRegionConfig")
});
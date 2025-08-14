var cG = E((c05, W7A) => {
    var {
        create: aAQ,
        defineProperty: y91,
        getOwnPropertyDescriptor: sAQ,
        getOwnPropertyNames: rAQ,
        getPrototypeOf: oAQ
    } = Object, tAQ = Object.prototype.hasOwnProperty, cs1 = (A, B) => y91(A, "name", {
        value: B,
        configurable: !0
    }), eAQ = (A, B) => {
        for (var Q in B) y91(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, I7A = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of rAQ(B))
                if (!tAQ.call(A, D) && D !== Q) y91(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = sAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, A2Q = (A, B, Q) => (Q = A != null ? aAQ(oAQ(A)) : {}, I7A(B || !A || !A.__esModule ? y91(Q, "default", {
        value: A,
        enumerable: !0
    }) : Q, A)), B2Q = (A) => I7A(y91({}, "__esModule", {
        value: !0
    }), A), Y7A = {};
    eAQ(Y7A, {
        resolveDefaultsModeConfig: () => X2Q
    });
    W7A.exports = B2Q(Y7A);
    var Q2Q = H4(),
        D7A = FZ(),
        Z2Q = Z9(),
        D2Q = "AWS_EXECUTION_ENV",
        G7A = "AWS_REGION",
        F7A = "AWS_DEFAULT_REGION",
        G2Q = "AWS_EC2_METADATA_DISABLED",
        F2Q = ["in-region", "cross-region", "mobile", "standard", "legacy"],
        I2Q = "/latest/meta-data/placement/region",
        Y2Q = "AWS_DEFAULTS_MODE",
        W2Q = "defaults_mode",
        J2Q = {
            environmentVariableSelector: (A) => {
                return A[Y2Q]
            },
            configFileSelector: (A) => {
                return A[W2Q]
            },
            default: "legacy"
        },
        X2Q = cs1(({
            region: A = D7A.loadConfig(Q2Q.NODE_REGION_CONFIG_OPTIONS),
            defaultsMode: B = D7A.loadConfig(J2Q)
        } = {}) => Z2Q.memoize(async () => {
            let Q = typeof B === "function" ? await B() : B;
            switch (Q?.toLowerCase()) {
                case "auto":
                    return V2Q(A);
                case "in-region":
                case "cross-region":
                case "mobile":
                case "standard":
                case "legacy":
                    return Promise.resolve(Q?.toLocaleLowerCase());
                case void 0:
                    return Promise.resolve("legacy");
                default:
                    throw new Error(`Invalid parameter for "defaultsMode", expect ${F2Q.join(", ")}, got ${Q}`)
            }
        }), "resolveDefaultsModeConfig"),
        V2Q = cs1(async (A) => {
            if (A) {
                let B = typeof A === "function" ? await A() : A,
                    Q = await K2Q();
                if (!Q) return "standard";
                if (B === Q) return "in-region";
                else return "cross-region"
            }
            return "standard"
        }, "resolveNodeDefaultsModeAuto"),
        K2Q = cs1(async () => {
            if (process.env[D2Q] && (process.env[G7A] || process.env[F7A])) return process.env[G7A] ?? process.env[F7A];
            if (!process.env[G2Q]) try {
                let {
                    getInstanceMetadataEndpoint: A,
                    httpRequest: B
                } = await Promise.resolve().then(() => A2Q(TF())), Q = await A();
                return (await B({
                    ...Q,
                    path: I2Q
                })).toString()
            } catch (A) {}
        }, "inferPhysicalRegion")
});
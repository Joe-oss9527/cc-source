var FZ = E((f15, z6A) => {
    var {
        defineProperty: pC1,
        getOwnPropertyDescriptor: Nr9,
        getOwnPropertyNames: Lr9
    } = Object, Mr9 = Object.prototype.hasOwnProperty, op = (A, B) => pC1(A, "name", {
        value: B,
        configurable: !0
    }), Rr9 = (A, B) => {
        for (var Q in B) pC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, Or9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Lr9(B))
                if (!Mr9.call(A, D) && D !== Q) pC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Nr9(B, D)) || Z.enumerable
                })
        }
        return A
    }, Tr9 = (A) => Or9(pC1({}, "__esModule", {
        value: !0
    }), A), H6A = {};
    Rr9(H6A, {
        loadConfig: () => kr9
    });
    z6A.exports = Tr9(H6A);
    var M91 = Z9();

    function ta1(A) {
        try {
            let B = new Set(Array.from(A.match(/([A-Z_]){3,}/g) ?? []));
            return B.delete("CONFIG"), B.delete("CONFIG_PREFIX_SEPARATOR"), B.delete("ENV"), [...B].join(", ")
        } catch (B) {
            return A
        }
    }
    op(ta1, "getSelectorName");
    var Pr9 = op((A, B) => async () => {
            try {
                let Q = A(process.env, B);
                if (Q === void 0) throw new Error;
                return Q
            } catch (Q) {
                throw new M91.CredentialsProviderError(Q.message || `Not found in ENV: ${ta1(A.toString())}`, {
                    logger: B?.logger
                })
            }
        }, "fromEnv"),
        C6A = G3(),
        Sr9 = op((A, {
            preferredFile: B = "config",
            ...Q
        } = {}) => async () => {
            let Z = C6A.getProfileName(Q),
                {
                    configFile: D,
                    credentialsFile: G
                } = await C6A.loadSharedConfigFiles(Q),
                F = G[Z] || {},
                I = D[Z] || {},
                Y = B === "config" ? {
                    ...F,
                    ...I
                } : {
                    ...I,
                    ...F
                };
            try {
                let J = A(Y, B === "config" ? D : G);
                if (J === void 0) throw new Error;
                return J
            } catch (W) {
                throw new M91.CredentialsProviderError(W.message || `Not found in config files w/ profile [${Z}]: ${ta1(A.toString())}`, {
                    logger: Q.logger
                })
            }
        }, "fromSharedConfigFiles"),
        jr9 = op((A) => typeof A === "function", "isFunction"),
        yr9 = op((A) => jr9(A) ? async () => await A(): M91.fromStatic(A), "fromStatic"),
        kr9 = op(({
            environmentVariableSelector: A,
            configFileSelector: B,
            default: Q
        }, Z = {}) => {
            let {
                signingName: D,
                logger: G
            } = Z, F = {
                signingName: D,
                logger: G
            };
            return M91.memoize(M91.chain(Pr9(A, F), Sr9(B, Z), yr9(Q)))
        }, "loadConfig")
});
var N6A = E(($6A) => {
    Object.defineProperty($6A, "__esModule", {
        value: !0
    });
    $6A.getEndpointUrlConfig = void 0;
    var E6A = G3(),
        U6A = "AWS_ENDPOINT_URL",
        w6A = "endpoint_url",
        _r9 = (A) => ({
            environmentVariableSelector: (B) => {
                let Q = A.split(" ").map((G) => G.toUpperCase()),
                    Z = B[[U6A, ...Q].join("_")];
                if (Z) return Z;
                let D = B[U6A];
                if (D) return D;
                return
            },
            configFileSelector: (B, Q) => {
                if (Q && B.services) {
                    let D = Q[["services", B.services].join(E6A.CONFIG_PREFIX_SEPARATOR)];
                    if (D) {
                        let G = A.split(" ").map((I) => I.toLowerCase()),
                            F = D[[G.join("_"), w6A].join(E6A.CONFIG_PREFIX_SEPARATOR)];
                        if (F) return F
                    }
                }
                let Z = B[w6A];
                if (Z) return Z;
                return
            },
            default: void 0
        });
    $6A.getEndpointUrlConfig = _r9
});
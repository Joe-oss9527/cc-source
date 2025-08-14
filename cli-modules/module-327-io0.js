var io0 = E((lo0) => {
    Object.defineProperty(lo0, "__esModule", {
        value: !0
    });
    lo0._resolveDeltasResponse = void 0;
    var co0 = Jy(),
        r_9 = 2;

    function o_9(A, B) {
        let Q = co0._typedJsonParse(B, "checksum", "DeltasEvaluationResponse");
        if (!Q) return {
            hadBadDeltaChecksum: !0
        };
        let Z = t_9(A, Q),
            D = e_9(Z),
            G = co0._DJB2Object({
                feature_gates: D.feature_gates,
                dynamic_configs: D.dynamic_configs,
                layer_configs: D.layer_configs
            }, r_9);
        if (G !== Q.checksumV2) return {
            hadBadDeltaChecksum: !0,
            badChecksum: G,
            badMergedConfigs: D,
            badFullResponse: Q.deltas_full_response
        };
        return JSON.stringify(D)
    }
    lo0._resolveDeltasResponse = o_9;

    function t_9(A, B) {
        return Object.assign(Object.assign(Object.assign({}, A), B), {
            feature_gates: Object.assign(Object.assign({}, A.feature_gates), B.feature_gates),
            layer_configs: Object.assign(Object.assign({}, A.layer_configs), B.layer_configs),
            dynamic_configs: Object.assign(Object.assign({}, A.dynamic_configs), B.dynamic_configs)
        })
    }

    function e_9(A) {
        let B = A;
        return ri1(A.deleted_gates, B.feature_gates), delete B.deleted_gates, ri1(A.deleted_configs, B.dynamic_configs), delete B.deleted_configs, ri1(A.deleted_layers, B.layer_configs), delete B.deleted_layers, B
    }

    function ri1(A, B) {
        A === null || A === void 0 || A.forEach((Q) => {
            delete B[Q]
        })
    }
});
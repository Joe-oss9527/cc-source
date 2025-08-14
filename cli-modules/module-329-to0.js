var to0 = E((ro0) => {
    Object.defineProperty(ro0, "__esModule", {
        value: !0
    });
    ro0._makeParamStoreGetter = void 0;
    var so0 = Jy(),
        QK1 = {
            disableExposureLog: !0
        };

    function ZK1(A) {
        return A == null || A.disableExposureLog === !1
    }

    function ti1(A, B) {
        return B != null && !so0._isTypeMatch(A, B)
    }

    function Bx9(A, B) {
        return A.value
    }

    function Qx9(A, B, Q) {
        if (A.getFeatureGate(B.gate_name, ZK1(Q) ? void 0 : QK1).value) return B.pass_value;
        return B.fail_value
    }

    function Zx9(A, B, Q, Z) {
        let G = A.getDynamicConfig(B.config_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getDynamicConfig(B.config_name);
        return G
    }

    function Dx9(A, B, Q, Z) {
        let G = A.getExperiment(B.experiment_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getExperiment(B.experiment_name);
        return G
    }

    function Gx9(A, B, Q, Z) {
        let G = A.getLayer(B.layer_name, QK1).get(B.param_name);
        if (ti1(G, Q)) return Q;
        if (ZK1(Z)) A.getLayer(B.layer_name).get(B.param_name);
        return G
    }

    function Fx9(A, B, Q) {
        return (Z, D) => {
            if (B == null) return D;
            let G = B[Z];
            if (G == null || D != null && so0._typeOf(D) !== G.param_type) return D;
            switch (G.ref_type) {
                case "static":
                    return Bx9(G, Q);
                case "gate":
                    return Qx9(A, G, Q);
                case "dynamic_config":
                    return Zx9(A, G, D, Q);
                case "experiment":
                    return Dx9(A, G, D, Q);
                case "layer":
                    return Gx9(A, G, D, Q);
                default:
                    return D
            }
        }
    }
    ro0._makeParamStoreGetter = Fx9
});
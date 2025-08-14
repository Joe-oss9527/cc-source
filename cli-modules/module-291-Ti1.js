var Ti1 = E((is0) => {
    Object.defineProperty(is0, "__esModule", {
        value: !0
    });
    is0._createLayerParameterExposure = is0._createConfigExposure = is0._mapExposures = is0._createGateExposure = is0._isExposureEvent = void 0;
    var cs0 = "statsig::config_exposure",
        ls0 = "statsig::gate_exposure",
        ps0 = "statsig::layer_exposure",
        Oi1 = (A, B, Q, Z, D) => {
            if (Q.bootstrapMetadata) Z.bootstrapMetadata = Q.bootstrapMetadata;
            return {
                eventName: A,
                user: B,
                value: null,
                metadata: gy9(Q, Z),
                secondaryExposures: D,
                time: Date.now()
            }
        },
        vy9 = ({
            eventName: A
        }) => {
            return A === ls0 || A === cs0 || A === ps0
        };
    is0._isExposureEvent = vy9;
    var by9 = (A, B, Q) => {
        var Z, D, G;
        let F = {
            gate: B.name,
            gateValue: String(B.value),
            ruleID: B.ruleID
        };
        if (((Z = B.__evaluation) === null || Z === void 0 ? void 0 : Z.version) != null) F.configVersion = B.__evaluation.version;
        return Oi1(ls0, A, B.details, F, bV1((G = (D = B.__evaluation) === null || D === void 0 ? void 0 : D.secondary_exposures) !== null && G !== void 0 ? G : [], Q))
    };
    is0._createGateExposure = by9;

    function bV1(A, B) {
        return A.map((Q) => {
            if (typeof Q === "string") return (B !== null && B !== void 0 ? B : {})[Q];
            return Q
        }).filter((Q) => Q != null)
    }
    is0._mapExposures = bV1;
    var fy9 = (A, B, Q) => {
        var Z, D, G, F;
        let I = {
            config: B.name,
            ruleID: B.ruleID
        };
        if (((Z = B.__evaluation) === null || Z === void 0 ? void 0 : Z.version) != null) I.configVersion = B.__evaluation.version;
        if (((D = B.__evaluation) === null || D === void 0 ? void 0 : D.passed) != null) I.rulePassed = String(B.__evaluation.passed);
        return Oi1(cs0, A, B.details, I, bV1((F = (G = B.__evaluation) === null || G === void 0 ? void 0 : G.secondary_exposures) !== null && F !== void 0 ? F : [], Q))
    };
    is0._createConfigExposure = fy9;
    var hy9 = (A, B, Q, Z) => {
        var D, G, F, I;
        let Y = B.__evaluation,
            W = ((D = Y === null || Y === void 0 ? void 0 : Y.explicit_parameters) === null || D === void 0 ? void 0 : D.includes(Q)) === !0,
            J = "",
            X = (G = Y === null || Y === void 0 ? void 0 : Y.undelegated_secondary_exposures) !== null && G !== void 0 ? G : [];
        if (W) J = (F = Y.allocated_experiment_name) !== null && F !== void 0 ? F : "", X = Y.secondary_exposures;
        let V = {
            config: B.name,
            parameterName: Q,
            ruleID: B.ruleID,
            allocatedExperiment: J,
            isExplicitParameter: String(W)
        };
        if (((I = B.__evaluation) === null || I === void 0 ? void 0 : I.version) != null) V.configVersion = B.__evaluation.version;
        return Oi1(ps0, A, B.details, V, bV1(X, Z))
    };
    is0._createLayerParameterExposure = hy9;
    var gy9 = (A, B) => {
        if (B.reason = A.reason, A.lcut) B.lcut = String(A.lcut);
        if (A.receivedAt) B.receivedAt = String(A.receivedAt);
        return B
    }
});
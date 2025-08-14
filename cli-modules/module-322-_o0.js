var _o0 = E((yo0) => {
    Object.defineProperty(yo0, "__esModule", {
        value: !0
    });
    yo0._makeTypedGet = yo0._mergeOverride = yo0._makeLayer = yo0._makeExperiment = yo0._makeDynamicConfig = yo0._makeFeatureGate = void 0;
    var j_9 = hW(),
        y_9 = kV1(),
        k_9 = "default";

    function si1(A, B, Q, Z) {
        var D;
        return {
            name: A,
            details: B,
            ruleID: (D = Q === null || Q === void 0 ? void 0 : Q.rule_id) !== null && D !== void 0 ? D : k_9,
            __evaluation: Q,
            value: Z
        }
    }

    function __9(A, B, Q) {
        return si1(A, B, Q, (Q === null || Q === void 0 ? void 0 : Q.value) === !0)
    }
    yo0._makeFeatureGate = __9;

    function jo0(A, B, Q) {
        var Z;
        let D = (Z = Q === null || Q === void 0 ? void 0 : Q.value) !== null && Z !== void 0 ? Z : {};
        return Object.assign(Object.assign({}, si1(A, B, Q, D)), {
            get: AK1(A, Q === null || Q === void 0 ? void 0 : Q.value)
        })
    }
    yo0._makeDynamicConfig = jo0;

    function x_9(A, B, Q) {
        var Z;
        let D = jo0(A, B, Q);
        return Object.assign(Object.assign({}, D), {
            groupName: (Z = Q === null || Q === void 0 ? void 0 : Q.group_name) !== null && Z !== void 0 ? Z : null
        })
    }
    yo0._makeExperiment = x_9;

    function v_9(A, B, Q, Z) {
        var D, G;
        return Object.assign(Object.assign({}, si1(A, B, Q, void 0)), {
            get: AK1(A, Q === null || Q === void 0 ? void 0 : Q.value, Z),
            groupName: (D = Q === null || Q === void 0 ? void 0 : Q.group_name) !== null && D !== void 0 ? D : null,
            __value: (G = Q === null || Q === void 0 ? void 0 : Q.value) !== null && G !== void 0 ? G : {}
        })
    }
    yo0._makeLayer = v_9;

    function b_9(A, B, Q, Z) {
        return Object.assign(Object.assign(Object.assign({}, A), B), {
            get: AK1(A.name, Q, Z)
        })
    }
    yo0._mergeOverride = b_9;

    function AK1(A, B, Q) {
        return (Z, D) => {
            var G;
            let F = (G = B === null || B === void 0 ? void 0 : B[Z]) !== null && G !== void 0 ? G : null;
            if (F == null) return D !== null && D !== void 0 ? D : null;
            if (D != null && !y_9._isTypeMatch(F, D)) return j_9.Log.warn(`Parameter type mismatch. '${A}.${Z}' was found to be type '${typeof F}' but fallback/return type is '${typeof D}'. See https://docs.statsig.com/client/javascript-sdk/#typed-getters`), D !== null && D !== void 0 ? D : null;
            return Q === null || Q === void 0 || Q(Z), F
        }
    }
    yo0._makeTypedGet = AK1
});
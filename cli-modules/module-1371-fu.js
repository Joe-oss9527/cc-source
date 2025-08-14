var fu = E((FO2) => {
    Object.defineProperty(FO2, "__esModule", {
        value: !0
    });
    FO2.unregisterGlobal = FO2.getGlobal = FO2.registerGlobal = void 0;
    var zo4 = tR2(),
        to = eF0(),
        Eo4 = GO2(),
        Uo4 = to.VERSION.split(".")[0],
        I31 = Symbol.for(`opentelemetry.js.api.${Uo4}`),
        Y31 = zo4._globalThis;

    function wo4(A, B, Q, Z = !1) {
        var D;
        let G = Y31[I31] = (D = Y31[I31]) !== null && D !== void 0 ? D : {
            version: to.VERSION
        };
        if (!Z && G[A]) {
            let F = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${A}`);
            return Q.error(F.stack || F.message), !1
        }
        if (G.version !== to.VERSION) {
            let F = new Error(`@opentelemetry/api: Registration of version v${G.version} for ${A} does not match previously registered API v${to.VERSION}`);
            return Q.error(F.stack || F.message), !1
        }
        return G[A] = B, Q.debug(`@opentelemetry/api: Registered a global for ${A} v${to.VERSION}.`), !0
    }
    FO2.registerGlobal = wo4;

    function $o4(A) {
        var B, Q;
        let Z = (B = Y31[I31]) === null || B === void 0 ? void 0 : B.version;
        if (!Z || !Eo4.isCompatible(Z)) return;
        return (Q = Y31[I31]) === null || Q === void 0 ? void 0 : Q[A]
    }
    FO2.getGlobal = $o4;

    function qo4(A, B) {
        B.debug(`@opentelemetry/api: Unregistering a global for ${A} v${to.VERSION}.`);
        let Q = Y31[I31];
        if (Q) delete Q[A]
    }
    FO2.unregisterGlobal = qo4
});
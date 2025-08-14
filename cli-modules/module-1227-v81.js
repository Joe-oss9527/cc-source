var v81 = E((uU5, NG2) => {
    var {
        defineProperty: yL1,
        getOwnPropertyDescriptor: LR4,
        getOwnPropertyNames: MR4
    } = Object, RR4 = Object.prototype.hasOwnProperty, jL1 = (A, B) => yL1(A, "name", {
        value: B,
        configurable: !0
    }), OR4 = (A, B) => {
        for (var Q in B) yL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TR4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MR4(B))
                if (!RR4.call(A, D) && D !== Q) yL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LR4(B, D)) || Z.enumerable
                })
        }
        return A
    }, PR4 = (A) => TR4(yL1({}, "__esModule", {
        value: !0
    }), A), EG2 = {};
    OR4(EG2, {
        NODE_APP_ID_CONFIG_OPTIONS: () => _R4,
        UA_APP_ID_ENV_NAME: () => $G2,
        UA_APP_ID_INI_NAME: () => qG2,
        createDefaultUserAgentProvider: () => wG2,
        crtAvailability: () => UG2,
        defaultUserAgent: () => jR4
    });
    NG2.exports = PR4(EG2);
    var zG2 = W1("os"),
        i30 = W1("process"),
        UG2 = {
            isCrtAvailable: !1
        },
        SR4 = jL1(() => {
            if (UG2.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        wG2 = jL1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${zG2.platform()}`, zG2.release()],
                        ["lang/js"],
                        ["md/nodejs", `${i30.versions.node}`]
                    ],
                    D = SR4();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (i30.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${i30.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        jR4 = wG2,
        yR4 = yr(),
        $G2 = "AWS_SDK_UA_APP_ID",
        qG2 = "sdk_ua_app_id",
        kR4 = "sdk-ua-app-id",
        _R4 = {
            environmentVariableSelector: jL1((A) => A[$G2], "environmentVariableSelector"),
            configFileSelector: jL1((A) => A[qG2] ?? A[kR4], "configFileSelector"),
            default: yR4.DEFAULT_UA_APP_ID
        }
});
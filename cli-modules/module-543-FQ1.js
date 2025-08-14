var FQ1 = E((I95, HzA) => {
    var {
        defineProperty: pz1,
        getOwnPropertyDescriptor: WKQ,
        getOwnPropertyNames: JKQ
    } = Object, XKQ = Object.prototype.hasOwnProperty, lz1 = (A, B) => pz1(A, "name", {
        value: B,
        configurable: !0
    }), VKQ = (A, B) => {
        for (var Q in B) pz1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, KKQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of JKQ(B))
                if (!XKQ.call(A, D) && D !== Q) pz1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = WKQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, CKQ = (A) => KKQ(pz1({}, "__esModule", {
        value: !0
    }), A), JzA = {};
    VKQ(JzA, {
        NODE_APP_ID_CONFIG_OPTIONS: () => wKQ,
        UA_APP_ID_ENV_NAME: () => KzA,
        UA_APP_ID_INI_NAME: () => CzA,
        createDefaultUserAgentProvider: () => VzA,
        crtAvailability: () => XzA,
        defaultUserAgent: () => zKQ
    });
    HzA.exports = CKQ(JzA);
    var WzA = W1("os"),
        ct1 = W1("process"),
        XzA = {
            isCrtAvailable: !1
        },
        HKQ = lz1(() => {
            if (XzA.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        VzA = lz1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${WzA.platform()}`, WzA.release()],
                        ["lang/js"],
                        ["md/nodejs", `${ct1.versions.node}`]
                    ],
                    D = HKQ();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (ct1.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${ct1.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        zKQ = VzA,
        EKQ = yi(),
        KzA = "AWS_SDK_UA_APP_ID",
        CzA = "sdk_ua_app_id",
        UKQ = "sdk-ua-app-id",
        wKQ = {
            environmentVariableSelector: lz1((A) => A[KzA], "environmentVariableSelector"),
            configFileSelector: lz1((A) => A[CzA] ?? A[UKQ], "configFileSelector"),
            default: EKQ.DEFAULT_UA_APP_ID
        }
});
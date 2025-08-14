var hM1 = E((zq5, HH2) => {
    var {
        defineProperty: fM1,
        getOwnPropertyDescriptor: uh4,
        getOwnPropertyNames: mh4
    } = Object, dh4 = Object.prototype.hasOwnProperty, bM1 = (A, B) => fM1(A, "name", {
        value: B,
        configurable: !0
    }), ch4 = (A, B) => {
        for (var Q in B) fM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, lh4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of mh4(B))
                if (!dh4.call(A, D) && D !== Q) fM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = uh4(B, D)) || Z.enumerable
                })
        }
        return A
    }, ph4 = (A) => lh4(fM1({}, "__esModule", {
        value: !0
    }), A), JH2 = {};
    ch4(JH2, {
        NODE_APP_ID_CONFIG_OPTIONS: () => rh4,
        UA_APP_ID_ENV_NAME: () => KH2,
        UA_APP_ID_INI_NAME: () => CH2,
        createDefaultUserAgentProvider: () => VH2,
        crtAvailability: () => XH2,
        defaultUserAgent: () => nh4
    });
    HH2.exports = ph4(JH2);
    var WH2 = W1("os"),
        ID0 = W1("process"),
        XH2 = {
            isCrtAvailable: !1
        },
        ih4 = bM1(() => {
            if (XH2.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        VH2 = bM1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${WH2.platform()}`, WH2.release()],
                        ["lang/js"],
                        ["md/nodejs", `${ID0.versions.node}`]
                    ],
                    D = ih4();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (ID0.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${ID0.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        nh4 = VH2,
        ah4 = D51(),
        KH2 = "AWS_SDK_UA_APP_ID",
        CH2 = "sdk_ua_app_id",
        sh4 = "sdk-ua-app-id",
        rh4 = {
            environmentVariableSelector: bM1((A) => A[KH2], "environmentVariableSelector"),
            configFileSelector: bM1((A) => A[CH2] ?? A[sh4], "configFileSelector"),
            default: ah4.DEFAULT_UA_APP_ID
        }
});
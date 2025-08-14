var S91 = E((b05, R3A) => {
    var {
        defineProperty: XH1,
        getOwnPropertyDescriptor: YAQ,
        getOwnPropertyNames: WAQ
    } = Object, JAQ = Object.prototype.hasOwnProperty, JH1 = (A, B) => XH1(A, "name", {
        value: B,
        configurable: !0
    }), XAQ = (A, B) => {
        for (var Q in B) XH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, VAQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of WAQ(B))
                if (!JAQ.call(A, D) && D !== Q) XH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = YAQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, KAQ = (A) => VAQ(XH1({}, "__esModule", {
        value: !0
    }), A), $3A = {};
    XAQ($3A, {
        NODE_APP_ID_CONFIG_OPTIONS: () => UAQ,
        UA_APP_ID_ENV_NAME: () => L3A,
        UA_APP_ID_INI_NAME: () => M3A,
        createDefaultUserAgentProvider: () => N3A,
        crtAvailability: () => q3A,
        defaultUserAgent: () => HAQ
    });
    R3A.exports = KAQ($3A);
    var w3A = W1("os"),
        fs1 = W1("process"),
        q3A = {
            isCrtAvailable: !1
        },
        CAQ = JH1(() => {
            if (q3A.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        N3A = JH1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${w3A.platform()}`, w3A.release()],
                        ["lang/js"],
                        ["md/nodejs", `${fs1.versions.node}`]
                    ],
                    D = CAQ();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (fs1.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${fs1.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        HAQ = N3A,
        zAQ = sp(),
        L3A = "AWS_SDK_UA_APP_ID",
        M3A = "sdk_ua_app_id",
        EAQ = "sdk-ua-app-id",
        UAQ = {
            environmentVariableSelector: JH1((A) => A[L3A], "environmentVariableSelector"),
            configFileSelector: JH1((A) => A[M3A] ?? A[EAQ], "configFileSelector"),
            default: zAQ.DEFAULT_UA_APP_ID
        }
});
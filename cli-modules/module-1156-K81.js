var K81 = E((Mz5, gB2) => {
    var {
        defineProperty: RN1,
        getOwnPropertyDescriptor: rX4,
        getOwnPropertyNames: oX4
    } = Object, tX4 = Object.prototype.hasOwnProperty, MN1 = (A, B) => RN1(A, "name", {
        value: B,
        configurable: !0
    }), eX4 = (A, B) => {
        for (var Q in B) RN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, AV4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of oX4(B))
                if (!tX4.call(A, D) && D !== Q) RN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = rX4(B, D)) || Z.enumerable
                })
        }
        return A
    }, BV4 = (A) => AV4(RN1({}, "__esModule", {
        value: !0
    }), A), xB2 = {};
    eX4(xB2, {
        NODE_APP_ID_CONFIG_OPTIONS: () => FV4,
        UA_APP_ID_ENV_NAME: () => fB2,
        UA_APP_ID_INI_NAME: () => hB2,
        createDefaultUserAgentProvider: () => bB2,
        crtAvailability: () => vB2,
        defaultUserAgent: () => ZV4
    });
    gB2.exports = BV4(xB2);
    var _B2 = W1("os"),
        n60 = W1("process"),
        vB2 = {
            isCrtAvailable: !1
        },
        QV4 = MN1(() => {
            if (vB2.isCrtAvailable) return ["md/crt-avail"];
            return null
        }, "isCrtAvailable"),
        bB2 = MN1(({
            serviceId: A,
            clientVersion: B
        }) => {
            return async (Q) => {
                let Z = [
                        ["aws-sdk-js", B],
                        ["ua", "2.1"],
                        [`os/${_B2.platform()}`, _B2.release()],
                        ["lang/js"],
                        ["md/nodejs", `${n60.versions.node}`]
                    ],
                    D = QV4();
                if (D) Z.push(D);
                if (A) Z.push([`api/${A}`, B]);
                if (n60.env.AWS_EXECUTION_ENV) Z.push([`exec-env/${n60.env.AWS_EXECUTION_ENV}`]);
                let G = await Q?.userAgentAppId?.();
                return G ? [...Z, [`app/${G}`]] : [...Z]
            }
        }, "createDefaultUserAgentProvider"),
        ZV4 = bB2,
        DV4 = ss(),
        fB2 = "AWS_SDK_UA_APP_ID",
        hB2 = "sdk_ua_app_id",
        GV4 = "sdk-ua-app-id",
        FV4 = {
            environmentVariableSelector: MN1((A) => A[fB2], "environmentVariableSelector"),
            configFileSelector: MN1((A) => A[hB2] ?? A[GV4], "configFileSelector"),
            default: DV4.DEFAULT_UA_APP_ID
        }
});
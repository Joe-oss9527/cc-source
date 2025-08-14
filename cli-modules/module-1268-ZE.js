var ZE = E((K$5, VV2) => {
    var {
        defineProperty: ZM1,
        getOwnPropertyDescriptor: m_4,
        getOwnPropertyNames: d_4
    } = Object, c_4 = Object.prototype.hasOwnProperty, DM1 = (A, B) => ZM1(A, "name", {
        value: B,
        configurable: !0
    }), l_4 = (A, B) => {
        for (var Q in B) ZM1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, p_4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of d_4(B))
                if (!c_4.call(A, D) && D !== Q) ZM1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = m_4(B, D)) || Z.enumerable
                })
        }
        return A
    }, i_4 = (A) => p_4(ZM1({}, "__esModule", {
        value: !0
    }), A), YV2 = {};
    l_4(YV2, {
        emitWarningIfUnsupportedVersion: () => n_4,
        setCredentialFeature: () => WV2,
        setFeature: () => JV2,
        setTokenFeature: () => XV2,
        state: () => EZ0
    });
    VV2.exports = i_4(YV2);
    var EZ0 = {
            warningEmitted: !1
        },
        n_4 = DM1((A) => {
            if (A && !EZ0.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) EZ0.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function WV2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    DM1(WV2, "setCredentialFeature");

    function JV2(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    DM1(JV2, "setFeature");

    function XV2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    DM1(XV2, "setTokenFeature")
});
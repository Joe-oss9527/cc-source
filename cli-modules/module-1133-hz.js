var hz = E((SH5, EA2) => {
    var {
        defineProperty: DN1,
        getOwnPropertyDescriptor: rI4,
        getOwnPropertyNames: oI4
    } = Object, tI4 = Object.prototype.hasOwnProperty, GN1 = (A, B) => DN1(A, "name", {
        value: B,
        configurable: !0
    }), eI4 = (A, B) => {
        for (var Q in B) DN1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, AY4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of oI4(B))
                if (!tI4.call(A, D) && D !== Q) DN1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = rI4(B, D)) || Z.enumerable
                })
        }
        return A
    }, BY4 = (A) => AY4(DN1({}, "__esModule", {
        value: !0
    }), A), KA2 = {};
    eI4(KA2, {
        emitWarningIfUnsupportedVersion: () => QY4,
        setCredentialFeature: () => CA2,
        setFeature: () => HA2,
        setTokenFeature: () => zA2,
        state: () => Z60
    });
    EA2.exports = BY4(KA2);
    var Z60 = {
            warningEmitted: !1
        },
        QY4 = GN1((A) => {
            if (A && !Z60.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) Z60.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function CA2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    GN1(CA2, "setCredentialFeature");

    function HA2(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    GN1(HA2, "setFeature");

    function zA2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    GN1(zA2, "setTokenFeature")
});
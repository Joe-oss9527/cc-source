var Ww = E((Ne8, SBA) => {
    var {
        defineProperty: YC1,
        getOwnPropertyDescriptor: Pc9,
        getOwnPropertyNames: Sc9
    } = Object, jc9 = Object.prototype.hasOwnProperty, WC1 = (A, B) => YC1(A, "name", {
        value: B,
        configurable: !0
    }), yc9 = (A, B) => {
        for (var Q in B) YC1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, kc9 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Sc9(B))
                if (!jc9.call(A, D) && D !== Q) YC1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Pc9(B, D)) || Z.enumerable
                })
        }
        return A
    }, _c9 = (A) => kc9(YC1({}, "__esModule", {
        value: !0
    }), A), RBA = {};
    yc9(RBA, {
        emitWarningIfUnsupportedVersion: () => xc9,
        setCredentialFeature: () => OBA,
        setFeature: () => TBA,
        setTokenFeature: () => PBA,
        state: () => Za1
    });
    SBA.exports = _c9(RBA);
    var Za1 = {
            warningEmitted: !1
        },
        xc9 = WC1((A) => {
            if (A && !Za1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) Za1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function OBA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    WC1(OBA, "setCredentialFeature");

    function TBA(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    WC1(TBA, "setFeature");

    function PBA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    WC1(PBA, "setTokenFeature")
});
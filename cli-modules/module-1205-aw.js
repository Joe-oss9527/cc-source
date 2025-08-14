var aw = E((iE5, DZ2) => {
    var {
        defineProperty: WL1,
        getOwnPropertyDescriptor: Tq4,
        getOwnPropertyNames: Pq4
    } = Object, Sq4 = Object.prototype.hasOwnProperty, JL1 = (A, B) => WL1(A, "name", {
        value: B,
        configurable: !0
    }), jq4 = (A, B) => {
        for (var Q in B) WL1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, yq4 = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of Pq4(B))
                if (!Sq4.call(A, D) && D !== Q) WL1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = Tq4(B, D)) || Z.enumerable
                })
        }
        return A
    }, kq4 = (A) => yq4(WL1({}, "__esModule", {
        value: !0
    }), A), AZ2 = {};
    jq4(AZ2, {
        emitWarningIfUnsupportedVersion: () => _q4,
        setCredentialFeature: () => BZ2,
        setFeature: () => QZ2,
        setTokenFeature: () => ZZ2,
        state: () => Q30
    });
    DZ2.exports = kq4(AZ2);
    var Q30 = {
            warningEmitted: !1
        },
        _q4 = JL1((A) => {
            if (A && !Q30.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) Q30.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function BZ2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    JL1(BZ2, "setCredentialFeature");

    function QZ2(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    JL1(QZ2, "setFeature");

    function ZZ2(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    JL1(ZZ2, "setTokenFeature")
});
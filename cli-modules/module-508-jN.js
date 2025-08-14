var jN = E((r25, $JA) => {
    var {
        defineProperty: pH1,
        getOwnPropertyDescriptor: LGQ,
        getOwnPropertyNames: MGQ
    } = Object, RGQ = Object.prototype.hasOwnProperty, co1 = (A, B) => pH1(A, "name", {
        value: B,
        configurable: !0
    }), OGQ = (A, B) => {
        for (var Q in B) pH1(A, Q, {
            get: B[Q],
            enumerable: !0
        })
    }, TGQ = (A, B, Q, Z) => {
        if (B && typeof B === "object" || typeof B === "function") {
            for (let D of MGQ(B))
                if (!RGQ.call(A, D) && D !== Q) pH1(A, D, {
                    get: () => B[D],
                    enumerable: !(Z = LGQ(B, D)) || Z.enumerable
                })
        }
        return A
    }, PGQ = (A) => TGQ(pH1({}, "__esModule", {
        value: !0
    }), A), EJA = {};
    OGQ(EJA, {
        emitWarningIfUnsupportedVersion: () => SGQ,
        setCredentialFeature: () => UJA,
        setFeature: () => wJA,
        state: () => do1
    });
    $JA.exports = PGQ(EJA);
    var do1 = {
            warningEmitted: !1
        },
        SGQ = co1((A) => {
            if (A && !do1.warningEmitted && parseInt(A.substring(1, A.indexOf("."))) < 18) do1.warningEmitted = !0, process.emitWarning(`NodeDeprecationWarning: The AWS SDK for JavaScript (v3) will
no longer support Node.js 16.x on January 6, 2025.

To continue receiving updates to AWS services, bug fixes, and security
updates please upgrade to a supported Node.js LTS version.

More information can be found at: https://a.co/74kJMmI`)
        }, "emitWarningIfUnsupportedVersion");

    function UJA(A, B, Q) {
        if (!A.$source) A.$source = {};
        return A.$source[B] = Q, A
    }
    co1(UJA, "setCredentialFeature");

    function wJA(A, B, Q) {
        if (!A.__aws_sdk_context) A.__aws_sdk_context = {
            features: {}
        };
        else if (!A.__aws_sdk_context.features) A.__aws_sdk_context.features = {};
        A.__aws_sdk_context.features[B] = Q
    }
    co1(wJA, "setFeature")
});
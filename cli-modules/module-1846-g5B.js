var g5B = E((qe5, h5B) => {
    var mx = h5B.exports = function(A, B, Q) {
        if (typeof B == "function") Q = B, B = {};
        Q = B.cb || Q;
        var Z = typeof Q == "function" ? Q : Q.pre || function() {},
            D = Q.post || function() {};
        Ty1(B, Z, D, A, "", A)
    };
    mx.keywords = {
        additionalItems: !0,
        items: !0,
        contains: !0,
        additionalProperties: !0,
        propertyNames: !0,
        not: !0
    };
    mx.arrayKeywords = {
        items: !0,
        allOf: !0,
        anyOf: !0,
        oneOf: !0
    };
    mx.propsKeywords = {
        definitions: !0,
        properties: !0,
        patternProperties: !0,
        dependencies: !0
    };
    mx.skipKeywords = {
        default: !0,
        enum: !0,
        const: !0,
        required: !0,
        maximum: !0,
        minimum: !0,
        exclusiveMaximum: !0,
        exclusiveMinimum: !0,
        multipleOf: !0,
        maxLength: !0,
        minLength: !0,
        pattern: !0,
        format: !0,
        maxItems: !0,
        minItems: !0,
        uniqueItems: !0,
        maxProperties: !0,
        minProperties: !0
    };

    function Ty1(A, B, Q, Z, D, G, F, I, Y, W) {
        if (Z && typeof Z == "object" && !Array.isArray(Z)) {
            B(Z, D, G, F, I, Y, W);
            for (var J in Z) {
                var X = Z[J];
                if (Array.isArray(X)) {
                    if (J in mx.arrayKeywords)
                        for (var V = 0; V < X.length; V++) Ty1(A, B, Q, X[V], D + "/" + J + "/" + V, G, D, J, Z, V)
                } else if (J in mx.propsKeywords) {
                    if (X && typeof X == "object")
                        for (var K in X) Ty1(A, B, Q, X[K], D + "/" + J + "/" + py6(K), G, D, J, Z, K)
                } else if (J in mx.keywords || A.allKeys && !(J in mx.skipKeywords)) Ty1(A, B, Q, X, D + "/" + J, G, D, J, Z)
            }
            Q(Z, D, G, F, I, Y, W)
        }
    }

    function py6(A) {
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }
});
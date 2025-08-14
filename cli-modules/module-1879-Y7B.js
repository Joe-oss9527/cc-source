var Y7B = E((A13, I7B) => {
    var F7B = ["multipleOf", "maximum", "exclusiveMaximum", "minimum", "exclusiveMinimum", "maxLength", "minLength", "pattern", "additionalItems", "maxItems", "minItems", "uniqueItems", "maxProperties", "minProperties", "required", "additionalProperties", "enum", "format", "const"];
    I7B.exports = function(A, B) {
        for (var Q = 0; Q < B.length; Q++) {
            A = JSON.parse(JSON.stringify(A));
            var Z = B[Q].split("/"),
                D = A,
                G;
            for (G = 1; G < Z.length; G++) D = D[Z[G]];
            for (G = 0; G < F7B.length; G++) {
                var F = F7B[G],
                    I = D[F];
                if (I) D[F] = {
                    anyOf: [I, {
                        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
                    }]
                }
            }
        }
        return A
    }
});
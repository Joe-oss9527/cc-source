var G7B = E((ee5, D7B) => {
    var Z7B = Q7B(),
        NH0 = ym().toHash;
    D7B.exports = function A() {
        var B = [{
                type: "number",
                rules: [{
                    maximum: ["exclusiveMaximum"]
                }, {
                    minimum: ["exclusiveMinimum"]
                }, "multipleOf", "format"]
            }, {
                type: "string",
                rules: ["maxLength", "minLength", "pattern", "format"]
            }, {
                type: "array",
                rules: ["maxItems", "minItems", "items", "contains", "uniqueItems"]
            }, {
                type: "object",
                rules: ["maxProperties", "minProperties", "required", "dependencies", "propertyNames", {
                    properties: ["additionalProperties", "patternProperties"]
                }]
            }, {
                rules: ["$ref", "const", "enum", "not", "anyOf", "oneOf", "allOf", "if"]
            }],
            Q = ["type", "$comment"],
            Z = ["$schema", "$id", "id", "$data", "$async", "title", "description", "default", "definitions", "examples", "readOnly", "writeOnly", "contentMediaType", "contentEncoding", "additionalItems", "then", "else"],
            D = ["number", "integer", "string", "array", "object", "boolean", "null"];
        return B.all = NH0(Q), B.types = NH0(D), B.forEach(function(G) {
            if (G.rules = G.rules.map(function(F) {
                    var I;
                    if (typeof F == "object") {
                        var Y = Object.keys(F)[0];
                        I = F[Y], F = Y, I.forEach(function(J) {
                            Q.push(J), B.all[J] = !0
                        })
                    }
                    Q.push(F);
                    var W = B.all[F] = {
                        keyword: F,
                        code: Z7B[F],
                        implements: I
                    };
                    return W
                }), B.all.$comment = {
                    keyword: "$comment",
                    code: Z7B.$comment
                }, G.type) B.types[G.type] = G
        }), B.keywords = NH0(Q.concat(Z)), B.custom = {}, B
    }
});
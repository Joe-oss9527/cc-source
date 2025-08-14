var ssA = E((pW5, asA) => {
    function r54(A) {
        var B = "[ \\t\\f]*",
            Q = "[ \\t\\f]+",
            Z = B + "[:=]" + B,
            D = Q,
            G = "(" + Z + "|" + D + ")",
            F = "([^\\\\\\W:= \\t\\f\\n]|\\\\.)+",
            I = "([^\\\\:= \\t\\f\\n]|\\\\.)+",
            Y = {
                end: G,
                relevance: 0,
                starts: {
                    className: "string",
                    end: /$/,
                    relevance: 0,
                    contains: [{
                        begin: "\\\\\\\\"
                    }, {
                        begin: "\\\\\\n"
                    }]
                }
            };
        return {
            name: ".properties",
            case_insensitive: !0,
            illegal: /\S/,
            contains: [A.COMMENT("^\\s*[!#]", "$"), {
                returnBegin: !0,
                variants: [{
                    begin: F + Z,
                    relevance: 1
                }, {
                    begin: F + D,
                    relevance: 0
                }],
                contains: [{
                    className: "attr",
                    begin: F,
                    endsParent: !0,
                    relevance: 0
                }],
                starts: Y
            }, {
                begin: I + G,
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    className: "meta",
                    begin: I,
                    endsParent: !0,
                    relevance: 0
                }],
                starts: Y
            }, {
                className: "attr",
                relevance: 0,
                begin: I + B + "$"
            }]
        }
    }
    asA.exports = r54
});
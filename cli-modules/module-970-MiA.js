var MiA = E((VY5, LiA) => {
    function L64(A) {
        let B = {
                className: "string",
                variants: [A.inherit(A.QUOTE_STRING_MODE, {
                    begin: '((u8?|U)|L)?"'
                }), {
                    begin: '(u8?|U)?R"',
                    end: '"',
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: "'\\\\?.",
                    end: "'",
                    illegal: "."
                }]
            },
            Q = {
                className: "number",
                variants: [{
                    begin: "\\b(\\d+(\\.\\d*)?|\\.\\d+)(u|U|l|L|ul|UL|f|F)"
                }, {
                    begin: A.C_NUMBER_RE
                }],
                relevance: 0
            },
            Z = {
                className: "meta",
                begin: "#",
                end: "$",
                keywords: {
                    "meta-keyword": "if else elif endif define undef ifdef ifndef"
                },
                contains: [{
                    begin: /\\\n/,
                    relevance: 0
                }, {
                    beginKeywords: "include",
                    end: "$",
                    keywords: {
                        "meta-keyword": "include"
                    },
                    contains: [A.inherit(B, {
                        className: "meta-string"
                    }), {
                        className: "meta-string",
                        begin: "<",
                        end: ">",
                        illegal: "\\n"
                    }]
                }, B, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            },
            D = {
                className: "variable",
                begin: /&[a-z\d_]*\b/
            },
            G = {
                className: "meta-keyword",
                begin: "/[a-z][a-z\\d-]*/"
            },
            F = {
                className: "symbol",
                begin: "^\\s*[a-zA-Z_][a-zA-Z\\d_]*:"
            },
            I = {
                className: "params",
                begin: "<",
                end: ">",
                contains: [Q, D]
            },
            Y = {
                className: "class",
                begin: /[a-zA-Z_][a-zA-Z\d_@]*\s\{/,
                end: /[{;=]/,
                returnBegin: !0,
                excludeEnd: !0
            };
        return {
            name: "Device Tree",
            keywords: "",
            contains: [{
                className: "class",
                begin: "/\\s*\\{",
                end: /\};/,
                relevance: 10,
                contains: [D, G, F, Y, I, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Q, B]
            }, D, G, F, Y, I, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Q, B, Z, {
                begin: A.IDENT_RE + "::",
                keywords: ""
            }]
        }
    }
    LiA.exports = L64
});
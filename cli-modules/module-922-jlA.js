var jlA = E((UI5, SlA) => {
    function nQ4(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function aQ4(...A) {
        return A.map((Q) => nQ4(Q)).join("")
    }

    function sQ4(A) {
        let B = /[a-zA-Z_$][a-zA-Z0-9_$]*/,
            Q = /([*]|[a-zA-Z_$][a-zA-Z0-9_$]*)/,
            Z = {
                className: "rest_arg",
                begin: /[.]{3}/,
                end: B,
                relevance: 10
            };
        return {
            name: "ActionScript",
            aliases: ["as"],
            keywords: {
                keyword: "as break case catch class const continue default delete do dynamic each else extends final finally for function get if implements import in include instanceof interface internal is namespace native new override package private protected public return set static super switch this throw try typeof use var void while with",
                literal: "true false null undefined"
            },
            contains: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.C_NUMBER_MODE, {
                className: "class",
                beginKeywords: "package",
                end: /\{/,
                contains: [A.TITLE_MODE]
            }, {
                className: "class",
                beginKeywords: "class interface",
                end: /\{/,
                excludeEnd: !0,
                contains: [{
                    beginKeywords: "extends implements"
                }, A.TITLE_MODE]
            }, {
                className: "meta",
                beginKeywords: "import include",
                end: /;/,
                keywords: {
                    "meta-keyword": "import include"
                }
            }, {
                className: "function",
                beginKeywords: "function",
                end: /[{;]/,
                excludeEnd: !0,
                illegal: /\S/,
                contains: [A.TITLE_MODE, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    contains: [A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, Z]
                }, {
                    begin: aQ4(/:\s*/, Q)
                }]
            }, A.METHOD_GUARD],
            illegal: /#/
        }
    }
    SlA.exports = sQ4
});
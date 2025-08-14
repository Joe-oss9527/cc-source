var EnA = E((vY5, znA) => {
    function e64(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function A84(A) {
        return B84("(?=", A, ")")
    }

    function B84(...A) {
        return A.map((Q) => e64(Q)).join("")
    }

    function OQ0(A, B = {}) {
        return B.variants = A, B
    }

    function Q84(A) {
        let Q = OQ0([A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    begin: /\w+@/,
                    relevance: 0
                }, {
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            })]),
            Z = {
                className: "regexp",
                begin: /~?\/[^\/\n]+\//,
                contains: [A.BACKSLASH_ESCAPE]
            },
            D = OQ0([A.BINARY_NUMBER_MODE, A.C_NUMBER_MODE]),
            G = OQ0([{
                begin: /"""/,
                end: /"""/
            }, {
                begin: /'''/,
                end: /'''/
            }, {
                begin: "\\$/",
                end: "/\\$",
                relevance: 10
            }, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE], {
                className: "string"
            });
        return {
            name: "Groovy",
            keywords: {
                built_in: "this super",
                literal: "true false null",
                keyword: "byte short char int long boolean float double void def as in assert trait abstract static volatile transient public private protected synchronized final class interface enum if else for while switch case break default continue throw throws try catch finally implements extends new import package return instanceof"
            },
            contains: [A.SHEBANG({
                binary: "groovy",
                relevance: 10
            }), Q, G, Z, D, {
                className: "class",
                beginKeywords: "class interface trait enum",
                end: /\{/,
                illegal: ":",
                contains: [{
                    beginKeywords: "extends implements"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                className: "meta",
                begin: "@[A-Za-z]+",
                relevance: 0
            }, {
                className: "attr",
                begin: "[A-Za-z0-9_$]+[ 	]*:",
                relevance: 0
            }, {
                begin: /\?/,
                end: /:/,
                relevance: 0,
                contains: [Q, G, Z, D, "self"]
            }, {
                className: "symbol",
                begin: "^[ 	]*" + A84("[A-Za-z0-9_$]+:"),
                excludeBegin: !0,
                end: "[A-Za-z0-9_$]+:",
                relevance: 0
            }],
            illegal: /#|<\//
        }
    }
    znA.exports = Q84
});
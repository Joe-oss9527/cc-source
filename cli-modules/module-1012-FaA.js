var FaA = E((AW5, GaA) => {
    var Bs = "[0-9](_*[0-9])*",
        h$1 = `\\.(${Bs})`,
        g$1 = "[0-9a-fA-F](_*[0-9a-fA-F])*",
        d84 = {
            className: "number",
            variants: [{
                begin: `(\\b(${Bs})((${h$1})|\\.)?|(${h$1}))[eE][+-]?(${Bs})[fFdD]?\\b`
            }, {
                begin: `\\b(${Bs})((${h$1})[fFdD]?\\b|\\.([fFdD]\\b)?)`
            }, {
                begin: `(${h$1})[fFdD]?\\b`
            }, {
                begin: `\\b(${Bs})[fFdD]\\b`
            }, {
                begin: `\\b0[xX]((${g$1})\\.?|(${g$1})?\\.(${g$1}))[pP][+-]?(${Bs})[fFdD]?\\b`
            }, {
                begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
            }, {
                begin: `\\b0[xX](${g$1})[lL]?\\b`
            }, {
                begin: "\\b0(_*[0-7])*[lL]?\\b"
            }, {
                begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
            }],
            relevance: 0
        };

    function c84(A) {
        let B = {
                keyword: "abstract as val var vararg get set class object open private protected public noinline crossinline dynamic final enum if else do while for when throw try catch finally import package is in fun override companion reified inline lateinit init interface annotation data sealed internal infix operator out by constructor super tailrec where const inner suspend typealias external expect actual",
                built_in: "Byte Short Char Int Long Boolean Float Double Void Unit Nothing",
                literal: "true false null"
            },
            Q = {
                className: "keyword",
                begin: /\b(break|continue|return|this)\b/,
                starts: {
                    contains: [{
                        className: "symbol",
                        begin: /@\w+/
                    }]
                }
            },
            Z = {
                className: "symbol",
                begin: A.UNDERSCORE_IDENT_RE + "@"
            },
            D = {
                className: "subst",
                begin: /\$\{/,
                end: /\}/,
                contains: [A.C_NUMBER_MODE]
            },
            G = {
                className: "variable",
                begin: "\\$" + A.UNDERSCORE_IDENT_RE
            },
            F = {
                className: "string",
                variants: [{
                    begin: '"""',
                    end: '"""(?=[^"])',
                    contains: [G, D]
                }, {
                    begin: "'",
                    end: "'",
                    illegal: /\n/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: '"',
                    end: '"',
                    illegal: /\n/,
                    contains: [A.BACKSLASH_ESCAPE, G, D]
                }]
            };
        D.contains.push(F);
        let I = {
                className: "meta",
                begin: "@(?:file|property|field|get|set|receiver|param|setparam|delegate)\\s*:(?:\\s*" + A.UNDERSCORE_IDENT_RE + ")?"
            },
            Y = {
                className: "meta",
                begin: "@" + A.UNDERSCORE_IDENT_RE,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    contains: [A.inherit(F, {
                        className: "meta-string"
                    })]
                }]
            },
            W = d84,
            J = A.COMMENT("/\\*", "\\*/", {
                contains: [A.C_BLOCK_COMMENT_MODE]
            }),
            X = {
                variants: [{
                    className: "type",
                    begin: A.UNDERSCORE_IDENT_RE
                }, {
                    begin: /\(/,
                    end: /\)/,
                    contains: []
                }]
            },
            V = X;
        return V.variants[1].contains = [X], X.variants[1].contains = [V], {
            name: "Kotlin",
            aliases: ["kt", "kts"],
            keywords: B,
            contains: [A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            }), A.C_LINE_COMMENT_MODE, J, Q, Z, I, Y, {
                className: "function",
                beginKeywords: "fun",
                end: "[(]|$",
                returnBegin: !0,
                excludeEnd: !0,
                keywords: B,
                relevance: 5,
                contains: [{
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "type",
                    begin: /</,
                    end: />/,
                    keywords: "reified",
                    relevance: 0
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    endsParent: !0,
                    keywords: B,
                    relevance: 0,
                    contains: [{
                        begin: /:/,
                        end: /[=,\/]/,
                        endsWithParent: !0,
                        contains: [X, A.C_LINE_COMMENT_MODE, J],
                        relevance: 0
                    }, A.C_LINE_COMMENT_MODE, J, I, Y, F, A.C_NUMBER_MODE]
                }, J]
            }, {
                className: "class",
                beginKeywords: "class interface trait",
                end: /[:\{(]|$/,
                excludeEnd: !0,
                illegal: "extends implements",
                contains: [{
                    beginKeywords: "public protected internal private constructor"
                }, A.UNDERSCORE_TITLE_MODE, {
                    className: "type",
                    begin: /</,
                    end: />/,
                    excludeBegin: !0,
                    excludeEnd: !0,
                    relevance: 0
                }, {
                    className: "type",
                    begin: /[,:]\s*/,
                    end: /[<\(,]|$/,
                    excludeBegin: !0,
                    returnEnd: !0
                }, I, Y]
            }, F, {
                className: "meta",
                begin: "^#!/usr/bin/env",
                end: "$",
                illegal: `
`
            }, W]
        }
    }
    GaA.exports = c84
});
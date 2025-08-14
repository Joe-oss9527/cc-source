var nnA = E((aY5, inA) => {
    var As = "[0-9](_*[0-9])*",
        b$1 = `\\.(${As})`,
        f$1 = "[0-9a-fA-F](_*[0-9a-fA-F])*",
        T84 = {
            className: "number",
            variants: [{
                begin: `(\\b(${As})((${b$1})|\\.)?|(${b$1}))[eE][+-]?(${As})[fFdD]?\\b`
            }, {
                begin: `\\b(${As})((${b$1})[fFdD]?\\b|\\.([fFdD]\\b)?)`
            }, {
                begin: `(${b$1})[fFdD]?\\b`
            }, {
                begin: `\\b(${As})[fFdD]\\b`
            }, {
                begin: `\\b0[xX]((${f$1})\\.?|(${f$1})?\\.(${f$1}))[pP][+-]?(${As})[fFdD]?\\b`
            }, {
                begin: "\\b(0|[1-9](_*[0-9])*)[lL]?\\b"
            }, {
                begin: `\\b0[xX](${f$1})[lL]?\\b`
            }, {
                begin: "\\b0(_*[0-7])*[lL]?\\b"
            }, {
                begin: "\\b0[bB][01](_*[01])*[lL]?\\b"
            }],
            relevance: 0
        };

    function P84(A) {
        var B = "[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*",
            Q = B + "(<" + B + "(\\s*,\\s*" + B + ")*>)?",
            Z = "false synchronized int abstract float private char boolean var static null if const for true while long strictfp finally protected import native final void enum else break transient catch instanceof byte super volatile case assert short package default double public try this switch continue throws protected public private module requires exports do",
            D = {
                className: "meta",
                begin: "@" + B,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    contains: ["self"]
                }]
            };
        let G = T84;
        return {
            name: "Java",
            aliases: ["jsp"],
            keywords: Z,
            illegal: /<\/|#/,
            contains: [A.COMMENT("/\\*\\*", "\\*/", {
                relevance: 0,
                contains: [{
                    begin: /\w+@/,
                    relevance: 0
                }, {
                    className: "doctag",
                    begin: "@[A-Za-z]+"
                }]
            }), {
                begin: /import java\.[a-z]+\./,
                keywords: "import",
                relevance: 2
            }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, {
                className: "class",
                beginKeywords: "class interface enum",
                end: /[{;=]/,
                excludeEnd: !0,
                relevance: 1,
                keywords: "class interface enum",
                illegal: /[:"\[\]]/,
                contains: [{
                    beginKeywords: "extends implements"
                }, A.UNDERSCORE_TITLE_MODE]
            }, {
                beginKeywords: "new throw return else",
                relevance: 0
            }, {
                className: "class",
                begin: "record\\s+" + A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                returnBegin: !0,
                excludeEnd: !0,
                end: /[{;=]/,
                keywords: Z,
                contains: [{
                    beginKeywords: "record"
                }, {
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: Z,
                    relevance: 0,
                    contains: [A.C_BLOCK_COMMENT_MODE]
                }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            }, {
                className: "function",
                begin: "(" + Q + "\\s+)+" + A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                returnBegin: !0,
                end: /[{;=]/,
                excludeEnd: !0,
                keywords: Z,
                contains: [{
                    begin: A.UNDERSCORE_IDENT_RE + "\\s*\\(",
                    returnBegin: !0,
                    relevance: 0,
                    contains: [A.UNDERSCORE_TITLE_MODE]
                }, {
                    className: "params",
                    begin: /\(/,
                    end: /\)/,
                    keywords: Z,
                    relevance: 0,
                    contains: [D, A.APOS_STRING_MODE, A.QUOTE_STRING_MODE, G, A.C_BLOCK_COMMENT_MODE]
                }, A.C_LINE_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE]
            }, G, D]
        }
    }
    inA.exports = P84
});
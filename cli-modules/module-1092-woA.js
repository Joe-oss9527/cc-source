var woA = E((OJ5, UoA) => {
    function Q74(A) {
        var B = "true false yes no null",
            Q = "[\\w#;/?:@&=+$,.~*'()[\\]]+",
            Z = {
                className: "attr",
                variants: [{
                    begin: "\\w[\\w :\\/.-]*:(?=[ 	]|$)"
                }, {
                    begin: '"\\w[\\w :\\/.-]*":(?=[ 	]|$)'
                }, {
                    begin: "'\\w[\\w :\\/.-]*':(?=[ 	]|$)"
                }]
            },
            D = {
                className: "template-variable",
                variants: [{
                    begin: /\{\{/,
                    end: /\}\}/
                }, {
                    begin: /%\{/,
                    end: /\}/
                }]
            },
            G = {
                className: "string",
                relevance: 0,
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /\S+/
                }],
                contains: [A.BACKSLASH_ESCAPE, D]
            },
            F = A.inherit(G, {
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /[^\s,{}[\]]+/
                }]
            }),
            I = "[0-9]{4}(-[0-9][0-9]){0,2}",
            Y = "([Tt \\t][0-9][0-9]?(:[0-9][0-9]){2})?",
            W = "(\\.[0-9]*)?",
            J = "([ \\t])*(Z|[-+][0-9][0-9]?(:[0-9][0-9])?)?",
            X = {
                className: "number",
                begin: "\\b" + I + Y + W + J + "\\b"
            },
            V = {
                end: ",",
                endsWithParent: !0,
                excludeEnd: !0,
                keywords: B,
                relevance: 0
            },
            K = {
                begin: /\{/,
                end: /\}/,
                contains: [V],
                illegal: "\\n",
                relevance: 0
            },
            C = {
                begin: "\\[",
                end: "\\]",
                contains: [V],
                illegal: "\\n",
                relevance: 0
            },
            H = [Z, {
                className: "meta",
                begin: "^---\\s*$",
                relevance: 10
            }, {
                className: "string",
                begin: "[\\|>]([1-9]?[+-])?[ ]*\\n( +)[^ ][^\\n]*\\n(\\2[^\\n]+\\n?)*"
            }, {
                begin: "<%[%=-]?",
                end: "[%-]?%>",
                subLanguage: "ruby",
                excludeBegin: !0,
                excludeEnd: !0,
                relevance: 0
            }, {
                className: "type",
                begin: "!\\w+!" + Q
            }, {
                className: "type",
                begin: "!<" + Q + ">"
            }, {
                className: "type",
                begin: "!" + Q
            }, {
                className: "type",
                begin: "!!" + Q
            }, {
                className: "meta",
                begin: "&" + A.UNDERSCORE_IDENT_RE + "$"
            }, {
                className: "meta",
                begin: "\\*" + A.UNDERSCORE_IDENT_RE + "$"
            }, {
                className: "bullet",
                begin: "-(?=[ ]|$)",
                relevance: 0
            }, A.HASH_COMMENT_MODE, {
                beginKeywords: B,
                keywords: {
                    literal: B
                }
            }, X, {
                className: "number",
                begin: A.C_NUMBER_RE + "\\b",
                relevance: 0
            }, K, C, G],
            z = [...H];
        return z.pop(), z.push(F), V.contains = z, {
            name: "YAML",
            case_insensitive: !0,
            aliases: ["yml"],
            contains: H
        }
    }
    UoA.exports = Q74
});
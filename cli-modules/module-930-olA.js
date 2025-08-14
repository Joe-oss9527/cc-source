var olA = E((OI5, rlA) => {
    function slA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function alA(A) {
        return $g("(?=", A, ")")
    }

    function F44(A) {
        return $g("(", A, ")?")
    }

    function $g(...A) {
        return A.map((Q) => slA(Q)).join("")
    }

    function I44(...A) {
        return "(" + A.map((Q) => slA(Q)).join("|") + ")"
    }

    function Y44(A) {
        let B = $g(/[A-Z_]/, F44(/[A-Z0-9_.-]*:/), /[A-Z0-9_.-]*/),
            Q = /[A-Za-z0-9._:-]+/,
            Z = {
                className: "symbol",
                begin: /&[a-z]+;|&#[0-9]+;|&#x[a-f0-9]+;/
            },
            D = {
                begin: /\s/,
                contains: [{
                    className: "meta-keyword",
                    begin: /#?[a-z_][a-z1-9_-]+/,
                    illegal: /\n/
                }]
            },
            G = A.inherit(D, {
                begin: /\(/,
                end: /\)/
            }),
            F = A.inherit(A.APOS_STRING_MODE, {
                className: "meta-string"
            }),
            I = A.inherit(A.QUOTE_STRING_MODE, {
                className: "meta-string"
            }),
            Y = {
                endsWithParent: !0,
                illegal: /</,
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: Q,
                    relevance: 0
                }, {
                    begin: /=\s*/,
                    relevance: 0,
                    contains: [{
                        className: "string",
                        endsParent: !0,
                        variants: [{
                            begin: /"/,
                            end: /"/,
                            contains: [Z]
                        }, {
                            begin: /'/,
                            end: /'/,
                            contains: [Z]
                        }, {
                            begin: /[^\s"'=<>`]+/
                        }]
                    }]
                }]
            };
        return {
            name: "HTML, XML",
            aliases: ["html", "xhtml", "rss", "atom", "xjb", "xsd", "xsl", "plist", "wsf", "svg"],
            case_insensitive: !0,
            contains: [{
                className: "meta",
                begin: /<![a-z]/,
                end: />/,
                relevance: 10,
                contains: [D, I, F, G, {
                    begin: /\[/,
                    end: /\]/,
                    contains: [{
                        className: "meta",
                        begin: /<![a-z]/,
                        end: />/,
                        contains: [D, G, I, F]
                    }]
                }]
            }, A.COMMENT(/<!--/, /-->/, {
                relevance: 10
            }), {
                begin: /<!\[CDATA\[/,
                end: /\]\]>/,
                relevance: 10
            }, Z, {
                className: "meta",
                begin: /<\?xml/,
                end: /\?>/,
                relevance: 10
            }, {
                className: "tag",
                begin: /<style(?=\s|>)/,
                end: />/,
                keywords: {
                    name: "style"
                },
                contains: [Y],
                starts: {
                    end: /<\/style>/,
                    returnEnd: !0,
                    subLanguage: ["css", "xml"]
                }
            }, {
                className: "tag",
                begin: /<script(?=\s|>)/,
                end: />/,
                keywords: {
                    name: "script"
                },
                contains: [Y],
                starts: {
                    end: /<\/script>/,
                    returnEnd: !0,
                    subLanguage: ["javascript", "handlebars", "xml"]
                }
            }, {
                className: "tag",
                begin: /<>|<\/>/
            }, {
                className: "tag",
                begin: $g(/</, alA($g(B, I44(/\/>/, />/, /\s/)))),
                end: /\/?>/,
                contains: [{
                    className: "name",
                    begin: B,
                    relevance: 0,
                    starts: Y
                }]
            }, {
                className: "tag",
                begin: $g(/<\//, alA($g(B, />/))),
                contains: [{
                    className: "name",
                    begin: B,
                    relevance: 0
                }, {
                    begin: />/,
                    relevance: 0,
                    endsParent: !0
                }]
            }]
        }
    }
    rlA.exports = Y44
});
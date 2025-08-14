var mnA = E((pY5, unA) => {
    function hnA(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function q84(A) {
        return gnA("(?=", A, ")")
    }

    function gnA(...A) {
        return A.map((Q) => hnA(Q)).join("")
    }

    function N84(...A) {
        return "(" + A.map((Q) => hnA(Q)).join("|") + ")"
    }

    function L84(A) {
        let B = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: /([+-]+)?[\d]+_[\d_]+/
                }, {
                    begin: A.NUMBER_RE
                }]
            },
            Q = A.COMMENT();
        Q.variants = [{
            begin: /;/,
            end: /$/
        }, {
            begin: /#/,
            end: /$/
        }];
        let Z = {
                className: "variable",
                variants: [{
                    begin: /\$[\w\d"][\w\d_]*/
                }, {
                    begin: /\$\{(.*?)\}/
                }]
            },
            D = {
                className: "literal",
                begin: /\bon|off|true|false|yes|no\b/
            },
            G = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE],
                variants: [{
                    begin: "'''",
                    end: "'''",
                    relevance: 10
                }, {
                    begin: '"""',
                    end: '"""',
                    relevance: 10
                }, {
                    begin: '"',
                    end: '"'
                }, {
                    begin: "'",
                    end: "'"
                }]
            },
            F = {
                begin: /\[/,
                end: /\]/,
                contains: [Q, D, Z, G, B, "self"],
                relevance: 0
            },
            J = N84(/[A-Za-z0-9_-]+/, /"(\\"|[^"])*"/, /'[^']*'/),
            X = gnA(J, "(\\s*\\.\\s*", J, ")*", q84(/\s*=\s*[^#\s]/));
        return {
            name: "TOML, also INI",
            aliases: ["toml"],
            case_insensitive: !0,
            illegal: /\S/,
            contains: [Q, {
                className: "section",
                begin: /\[+/,
                end: /\]+/
            }, {
                begin: X,
                className: "attr",
                starts: {
                    end: /$/,
                    contains: [Q, F, D, Z, G, B]
                }
            }]
        }
    }
    unA.exports = L84
});
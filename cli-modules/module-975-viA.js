var viA = E((EY5, xiA) => {
    function P64(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function S64(A) {
        return _iA("(?=", A, ")")
    }

    function _iA(...A) {
        return A.map((Q) => P64(Q)).join("")
    }

    function j64(A) {
        let Q = {
                keyword: "and then defined module in return redo if BEGIN retry end for self when next until do begin unless END rescue else break undef not super class case require yield alias while ensure elsif or include attr_reader attr_writer attr_accessor __FILE__",
                built_in: "proc lambda",
                literal: "true false nil"
            },
            Z = {
                className: "doctag",
                begin: "@[A-Za-z]+"
            },
            D = {
                begin: "#<",
                end: ">"
            },
            G = [A.COMMENT("#", "$", {
                contains: [Z]
            }), A.COMMENT("^=begin", "^=end", {
                contains: [Z],
                relevance: 10
            }), A.COMMENT("^__END__", "\\n$")],
            F = {
                className: "subst",
                begin: /#\{/,
                end: /\}/,
                keywords: Q
            },
            I = {
                className: "string",
                contains: [A.BACKSLASH_ESCAPE, F],
                variants: [{
                    begin: /'/,
                    end: /'/
                }, {
                    begin: /"/,
                    end: /"/
                }, {
                    begin: /`/,
                    end: /`/
                }, {
                    begin: /%[qQwWx]?\(/,
                    end: /\)/
                }, {
                    begin: /%[qQwWx]?\[/,
                    end: /\]/
                }, {
                    begin: /%[qQwWx]?\{/,
                    end: /\}/
                }, {
                    begin: /%[qQwWx]?</,
                    end: />/
                }, {
                    begin: /%[qQwWx]?\//,
                    end: /\//
                }, {
                    begin: /%[qQwWx]?%/,
                    end: /%/
                }, {
                    begin: /%[qQwWx]?-/,
                    end: /-/
                }, {
                    begin: /%[qQwWx]?\|/,
                    end: /\|/
                }, {
                    begin: /\B\?(\\\d{1,3})/
                }, {
                    begin: /\B\?(\\x[A-Fa-f0-9]{1,2})/
                }, {
                    begin: /\B\?(\\u\{?[A-Fa-f0-9]{1,6}\}?)/
                }, {
                    begin: /\B\?(\\M-\\C-|\\M-\\c|\\c\\M-|\\M-|\\C-\\M-)[\x20-\x7e]/
                }, {
                    begin: /\B\?\\(c|C-)[\x20-\x7e]/
                }, {
                    begin: /\B\?\\?\S/
                }, {
                    begin: /<<[-~]?'?(\w+)\n(?:[^\n]*\n)*?\s*\1\b/,
                    returnBegin: !0,
                    contains: [{
                        begin: /<<[-~]?'?/
                    }, A.END_SAME_AS_BEGIN({
                        begin: /(\w+)/,
                        end: /(\w+)/,
                        contains: [A.BACKSLASH_ESCAPE, F]
                    })]
                }]
            },
            Y = "[1-9](_?[0-9])*|0",
            W = "[0-9](_?[0-9])*",
            J = {
                className: "number",
                relevance: 0,
                variants: [{
                    begin: "\\b([1-9](_?[0-9])*|0)(\\.([0-9](_?[0-9])*))?([eE][+-]?([0-9](_?[0-9])*)|r)?i?\\b"
                }, {
                    begin: "\\b0[dD][0-9](_?[0-9])*r?i?\\b"
                }, {
                    begin: "\\b0[bB][0-1](_?[0-1])*r?i?\\b"
                }, {
                    begin: "\\b0[oO][0-7](_?[0-7])*r?i?\\b"
                }, {
                    begin: "\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*r?i?\\b"
                }, {
                    begin: "\\b0(_?[0-7])+r?i?\\b"
                }]
            },
            X = {
                className: "params",
                begin: "\\(",
                end: "\\)",
                endsParent: !0,
                keywords: Q
            },
            V = [I, {
                className: "class",
                beginKeywords: "class module",
                end: "$|;",
                illegal: /=/,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "[A-Za-z_]\\w*(::\\w+)*(\\?|!)?"
                }), {
                    begin: "<\\s*",
                    contains: [{
                        begin: "(" + A.IDENT_RE + "::)?" + A.IDENT_RE,
                        relevance: 0
                    }]
                }].concat(G)
            }, {
                className: "function",
                begin: _iA(/def\s+/, S64("([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)\\s*(\\(|;|$)")),
                relevance: 0,
                keywords: "def",
                end: "$|;",
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
                }), X].concat(G)
            }, {
                begin: A.IDENT_RE + "::"
            }, {
                className: "symbol",
                begin: A.UNDERSCORE_IDENT_RE + "(!|\\?)?:",
                relevance: 0
            }, {
                className: "symbol",
                begin: ":(?!\\s)",
                contains: [I, {
                    begin: "([a-zA-Z_]\\w*[!?=]?|[-+~]@|<<|>>|=~|===?|<=>|[<>]=?|\\*\\*|[-/+%^&*~`|]|\\[\\]=?)"
                }],
                relevance: 0
            }, J, {
                className: "variable",
                begin: "(\\$\\W)|((\\$|@@?)(\\w+))(?=[^@$?])(?![A-Za-z])(?![@$?'])"
            }, {
                className: "params",
                begin: /\|/,
                end: /\|/,
                relevance: 0,
                keywords: Q
            }, {
                begin: "(" + A.RE_STARTERS_RE + "|unless)\\s*",
                keywords: "unless",
                contains: [{
                    className: "regexp",
                    contains: [A.BACKSLASH_ESCAPE, F],
                    illegal: /\n/,
                    variants: [{
                        begin: "/",
                        end: "/[a-z]*"
                    }, {
                        begin: /%r\{/,
                        end: /\}[a-z]*/
                    }, {
                        begin: "%r\\(",
                        end: "\\)[a-z]*"
                    }, {
                        begin: "%r!",
                        end: "![a-z]*"
                    }, {
                        begin: "%r\\[",
                        end: "\\][a-z]*"
                    }]
                }].concat(D, G),
                relevance: 0
            }].concat(D, G);
        F.contains = V, X.contains = V;
        let K = "[>?]>",
            C = "[\\w#]+\\(\\w+\\):\\d+:\\d+>",
            H = "(\\w+-)?\\d+\\.\\d+\\.\\d+(p\\d+)?[^\\d][^>]+>",
            z = [{
                begin: /^\s*=>/,
                starts: {
                    end: "$",
                    contains: V
                }
            }, {
                className: "meta",
                begin: "^(" + K + "|" + C + "|" + H + ")(?=[ ])",
                starts: {
                    end: "$",
                    contains: V
                }
            }];
        return G.unshift(D), {
            name: "Ruby",
            aliases: ["rb", "gemspec", "podspec", "thor", "irb"],
            keywords: Q,
            illegal: /\/\*/,
            contains: [A.SHEBANG({
                binary: "ruby"
            })].concat(z).concat(G).concat(V)
        }
    }
    xiA.exports = j64
});
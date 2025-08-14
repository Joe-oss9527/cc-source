var GsA = E((LW5, DsA) => {
    function P54(A) {
        let B = {
                keyword: "if then not for in while do return else elseif break continue switch and or unless when class extends super local import export from using",
                literal: "true false nil",
                built_in: "_G _VERSION assert collectgarbage dofile error getfenv getmetatable ipairs load loadfile loadstring module next pairs pcall print rawequal rawget rawset require select setfenv setmetatable tonumber tostring type unpack xpcall coroutine debug io math os package string table"
            },
            Q = "[A-Za-z$_][0-9A-Za-z$_]*",
            Z = {
                className: "subst",
                begin: /#\{/,
                end: /\}/,
                keywords: B
            },
            D = [A.inherit(A.C_NUMBER_MODE, {
                starts: {
                    end: "(\\s*/)?",
                    relevance: 0
                }
            }), {
                className: "string",
                variants: [{
                    begin: /'/,
                    end: /'/,
                    contains: [A.BACKSLASH_ESCAPE]
                }, {
                    begin: /"/,
                    end: /"/,
                    contains: [A.BACKSLASH_ESCAPE, Z]
                }]
            }, {
                className: "built_in",
                begin: "@__" + A.IDENT_RE
            }, {
                begin: "@" + A.IDENT_RE
            }, {
                begin: A.IDENT_RE + "\\\\" + A.IDENT_RE
            }];
        Z.contains = D;
        let G = A.inherit(A.TITLE_MODE, {
                begin: "[A-Za-z$_][0-9A-Za-z$_]*"
            }),
            F = "(\\(.*\\)\\s*)?\\B[-=]>",
            I = {
                className: "params",
                begin: "\\([^\\(]",
                returnBegin: !0,
                contains: [{
                    begin: /\(/,
                    end: /\)/,
                    keywords: B,
                    contains: ["self"].concat(D)
                }]
            };
        return {
            name: "MoonScript",
            aliases: ["moon"],
            keywords: B,
            illegal: /\/\*/,
            contains: D.concat([A.COMMENT("--", "$"), {
                className: "function",
                begin: "^\\s*[A-Za-z$_][0-9A-Za-z$_]*\\s*=\\s*" + F,
                end: "[-=]>",
                returnBegin: !0,
                contains: [G, I]
            }, {
                begin: /[\(,:=]\s*/,
                relevance: 0,
                contains: [{
                    className: "function",
                    begin: F,
                    end: "[-=]>",
                    returnBegin: !0,
                    contains: [I]
                }]
            }, {
                className: "class",
                beginKeywords: "class",
                end: "$",
                illegal: /[:="\[\]]/,
                contains: [{
                    beginKeywords: "extends",
                    endsWithParent: !0,
                    illegal: /[:="\[\]]/,
                    contains: [G]
                }, G]
            }, {
                className: "name",
                begin: "[A-Za-z$_][0-9A-Za-z$_]*:",
                end: ":",
                returnBegin: !0,
                returnEnd: !0,
                relevance: 0
            }])
        }
    }
    DsA.exports = P54
});
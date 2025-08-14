var _nA = E((dY5, knA) => {
    function z84(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function E84(...A) {
        return A.map((Q) => z84(Q)).join("")
    }

    function U84(A) {
        let Z = {
                className: "attribute",
                begin: E84("^", /[A-Za-z][A-Za-z0-9-]*/, "(?=\\:\\s)"),
                starts: {
                    contains: [{
                        className: "punctuation",
                        begin: /: /,
                        relevance: 0,
                        starts: {
                            end: "$",
                            relevance: 0
                        }
                    }]
                }
            },
            D = [Z, {
                begin: "\\n\\n",
                starts: {
                    subLanguage: [],
                    endsWithParent: !0
                }
            }];
        return {
            name: "HTTP",
            aliases: ["https"],
            illegal: /\S/,
            contains: [{
                begin: "^(?=HTTP/(2|1\\.[01]) \\d{3})",
                end: /$/,
                contains: [{
                    className: "meta",
                    begin: "HTTP/(2|1\\.[01])"
                }, {
                    className: "number",
                    begin: "\\b\\d{3}\\b"
                }],
                starts: {
                    end: /\b\B/,
                    illegal: /\S/,
                    contains: D
                }
            }, {
                begin: "(?=^[A-Z]+ (.*?) HTTP/(2|1\\.[01])$)",
                end: /$/,
                contains: [{
                    className: "string",
                    begin: " ",
                    end: " ",
                    excludeBegin: !0,
                    excludeEnd: !0
                }, {
                    className: "meta",
                    begin: "HTTP/(2|1\\.[01])"
                }, {
                    className: "keyword",
                    begin: "[A-Z]+"
                }],
                starts: {
                    end: /\b\B/,
                    illegal: /\S/,
                    contains: D
                }
            }, A.inherit(Z, {
                relevance: 0
            })]
        }
    }
    knA.exports = U84
});
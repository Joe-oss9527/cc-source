var KsA = E((TW5, VsA) => {
    function k54(A) {
        let B = {
                keyword: "rec with let in inherit assert if else then",
                literal: "true false or and null",
                built_in: "import abort baseNameOf dirOf isNull builtins map removeAttrs throw toString derivation"
            },
            Q = {
                className: "subst",
                begin: /\$\{/,
                end: /\}/,
                keywords: B
            },
            Z = {
                begin: /[a-zA-Z0-9-_]+(\s*=)/,
                returnBegin: !0,
                relevance: 0,
                contains: [{
                    className: "attr",
                    begin: /\S+/
                }]
            },
            D = {
                className: "string",
                contains: [Q],
                variants: [{
                    begin: "''",
                    end: "''"
                }, {
                    begin: '"',
                    end: '"'
                }]
            },
            G = [A.NUMBER_MODE, A.HASH_COMMENT_MODE, A.C_BLOCK_COMMENT_MODE, D, Z];
        return Q.contains = G, {
            name: "Nix",
            aliases: ["nixos"],
            keywords: B,
            contains: G
        }
    }
    VsA.exports = k54
});
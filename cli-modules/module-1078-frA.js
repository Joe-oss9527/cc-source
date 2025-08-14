var frA = E((VJ5, brA) => {
    function j34(A) {
        return {
            name: "Shell Session",
            aliases: ["console"],
            contains: [{
                className: "meta",
                begin: /^\s{0,3}[/~\w\d[\]()@-]*[>%$#]/,
                starts: {
                    end: /[^\\](?=\s*$)/,
                    subLanguage: "bash"
                }
            }]
        }
    }
    brA.exports = j34
});
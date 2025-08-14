var CpA = E((xI5, KpA) => {
    function U44(A) {
        if (!A) return null;
        if (typeof A === "string") return A;
        return A.source
    }

    function w44(...A) {
        return A.map((Q) => U44(Q)).join("")
    }

    function $44(A) {
        let B = {},
            Q = {
                begin: /\$\{/,
                end: /\}/,
                contains: ["self", {
                    begin: /:-/,
                    contains: [B]
                }]
            };
        Object.assign(B, {
            className: "variable",
            variants: [{
                begin: w44(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])")
            }, Q]
        });
        let Z = {
                className: "subst",
                begin: /\$\(/,
                end: /\)/,
                contains: [A.BACKSLASH_ESCAPE]
            },
            D = {
                begin: /<<-?\s*(?=\w+)/,
                starts: {
                    contains: [A.END_SAME_AS_BEGIN({
                        begin: /(\w+)/,
                        end: /(\w+)/,
                        className: "string"
                    })]
                }
            },
            G = {
                className: "string",
                begin: /"/,
                end: /"/,
                contains: [A.BACKSLASH_ESCAPE, B, Z]
            };
        Z.contains.push(G);
        let F = {
                className: "",
                begin: /\\"/
            },
            I = {
                className: "string",
                begin: /'/,
                end: /'/
            },
            Y = {
                begin: /\$\(\(/,
                end: /\)\)/,
                contains: [{
                    begin: /\d+#[0-9a-f]+/,
                    className: "number"
                }, A.NUMBER_MODE, B]
            },
            W = ["fish", "bash", "zsh", "sh", "csh", "ksh", "tcsh", "dash", "scsh"],
            J = A.SHEBANG({
                binary: `(${W.join("|")})`,
                relevance: 10
            }),
            X = {
                className: "function",
                begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
                returnBegin: !0,
                contains: [A.inherit(A.TITLE_MODE, {
                    begin: /\w[\w\d_]*/
                })],
                relevance: 0
            };
        return {
            name: "Bash",
            aliases: ["sh", "zsh"],
            keywords: {
                $pattern: /\b[a-z._-]+\b/,
                keyword: "if then else elif fi for while in do done case esac function",
                literal: "true false",
                built_in: "break cd continue eval exec exit export getopts hash pwd readonly return shift test times trap umask unset alias bind builtin caller command declare echo enable help let local logout mapfile printf read readarray source type typeset ulimit unalias set shopt autoload bg bindkey bye cap chdir clone comparguments compcall compctl compdescribe compfiles compgroups compquote comptags comptry compvalues dirs disable disown echotc echoti emulate fc fg float functions getcap getln history integer jobs kill limit log noglob popd print pushd pushln rehash sched setcap setopt stat suspend ttyctl unfunction unhash unlimit unsetopt vared wait whence where which zcompile zformat zftp zle zmodload zparseopts zprof zpty zregexparse zsocket zstyle ztcp"
            },
            contains: [J, A.SHEBANG(), X, Y, A.HASH_COMMENT_MODE, D, G, F, I, B]
        }
    }
    KpA.exports = $44
});
var MT0 = E((BR8) => {
    var {
        humanReadableArgName: AR8
    } = ug1();
    class BcB {
        constructor() {
            this.helpWidth = void 0, this.sortSubcommands = !1, this.sortOptions = !1, this.showGlobalOptions = !1
        }
        visibleCommands(A) {
            let B = A.commands.filter((Z) => !Z._hidden),
                Q = A._getHelpCommand();
            if (Q && !Q._hidden) B.push(Q);
            if (this.sortSubcommands) B.sort((Z, D) => {
                return Z.name().localeCompare(D.name())
            });
            return B
        }
        compareOptions(A, B) {
            let Q = (Z) => {
                return Z.short ? Z.short.replace(/^-/, "") : Z.long.replace(/^--/, "")
            };
            return Q(A).localeCompare(Q(B))
        }
        visibleOptions(A) {
            let B = A.options.filter((Z) => !Z.hidden),
                Q = A._getHelpOption();
            if (Q && !Q.hidden) {
                let Z = Q.short && A._findOption(Q.short),
                    D = Q.long && A._findOption(Q.long);
                if (!Z && !D) B.push(Q);
                else if (Q.long && !D) B.push(A.createOption(Q.long, Q.description));
                else if (Q.short && !Z) B.push(A.createOption(Q.short, Q.description))
            }
            if (this.sortOptions) B.sort(this.compareOptions);
            return B
        }
        visibleGlobalOptions(A) {
            if (!this.showGlobalOptions) return [];
            let B = [];
            for (let Q = A.parent; Q; Q = Q.parent) {
                let Z = Q.options.filter((D) => !D.hidden);
                B.push(...Z)
            }
            if (this.sortOptions) B.sort(this.compareOptions);
            return B
        }
        visibleArguments(A) {
            if (A._argsDescription) A.registeredArguments.forEach((B) => {
                B.description = B.description || A._argsDescription[B.name()] || ""
            });
            if (A.registeredArguments.find((B) => B.description)) return A.registeredArguments;
            return []
        }
        subcommandTerm(A) {
            let B = A.registeredArguments.map((Q) => AR8(Q)).join(" ");
            return A._name + (A._aliases[0] ? "|" + A._aliases[0] : "") + (A.options.length ? " [options]" : "") + (B ? " " + B : "")
        }
        optionTerm(A) {
            return A.flags
        }
        argumentTerm(A) {
            return A.name()
        }
        longestSubcommandTermLength(A, B) {
            return B.visibleCommands(A).reduce((Q, Z) => {
                return Math.max(Q, B.subcommandTerm(Z).length)
            }, 0)
        }
        longestOptionTermLength(A, B) {
            return B.visibleOptions(A).reduce((Q, Z) => {
                return Math.max(Q, B.optionTerm(Z).length)
            }, 0)
        }
        longestGlobalOptionTermLength(A, B) {
            return B.visibleGlobalOptions(A).reduce((Q, Z) => {
                return Math.max(Q, B.optionTerm(Z).length)
            }, 0)
        }
        longestArgumentTermLength(A, B) {
            return B.visibleArguments(A).reduce((Q, Z) => {
                return Math.max(Q, B.argumentTerm(Z).length)
            }, 0)
        }
        commandUsage(A) {
            let B = A._name;
            if (A._aliases[0]) B = B + "|" + A._aliases[0];
            let Q = "";
            for (let Z = A.parent; Z; Z = Z.parent) Q = Z.name() + " " + Q;
            return Q + B + " " + A.usage()
        }
        commandDescription(A) {
            return A.description()
        }
        subcommandDescription(A) {
            return A.summary() || A.description()
        }
        optionDescription(A) {
            let B = [];
            if (A.argChoices) B.push(`choices: ${A.argChoices.map((Q)=>JSON.stringify(Q)).join(", ")}`);
            if (A.defaultValue !== void 0) {
                if (A.required || A.optional || A.isBoolean() && typeof A.defaultValue === "boolean") B.push(`default: ${A.defaultValueDescription||JSON.stringify(A.defaultValue)}`)
            }
            if (A.presetArg !== void 0 && A.optional) B.push(`preset: ${JSON.stringify(A.presetArg)}`);
            if (A.envVar !== void 0) B.push(`env: ${A.envVar}`);
            if (B.length > 0) return `${A.description} (${B.join(", ")})`;
            return A.description
        }
        argumentDescription(A) {
            let B = [];
            if (A.argChoices) B.push(`choices: ${A.argChoices.map((Q)=>JSON.stringify(Q)).join(", ")}`);
            if (A.defaultValue !== void 0) B.push(`default: ${A.defaultValueDescription||JSON.stringify(A.defaultValue)}`);
            if (B.length > 0) {
                let Q = `(${B.join(", ")})`;
                if (A.description) return `${A.description} ${Q}`;
                return Q
            }
            return A.description
        }
        formatHelp(A, B) {
            let Q = B.padWidth(A, B),
                Z = B.helpWidth || 80,
                D = 2,
                G = 2;

            function F(K, C) {
                if (C) {
                    let H = `${K.padEnd(Q+2)}${C}`;
                    return B.wrap(H, Z - 2, Q + 2)
                }
                return K
            }

            function I(K) {
                return K.join(`
`).replace(/^/gm, " ".repeat(2))
            }
            let Y = [`Usage: ${B.commandUsage(A)}`, ""],
                W = B.commandDescription(A);
            if (W.length > 0) Y = Y.concat([B.wrap(W, Z, 0), ""]);
            let J = B.visibleArguments(A).map((K) => {
                return F(B.argumentTerm(K), B.argumentDescription(K))
            });
            if (J.length > 0) Y = Y.concat(["Arguments:", I(J), ""]);
            let X = B.visibleOptions(A).map((K) => {
                return F(B.optionTerm(K), B.optionDescription(K))
            });
            if (X.length > 0) Y = Y.concat(["Options:", I(X), ""]);
            if (this.showGlobalOptions) {
                let K = B.visibleGlobalOptions(A).map((C) => {
                    return F(B.optionTerm(C), B.optionDescription(C))
                });
                if (K.length > 0) Y = Y.concat(["Global Options:", I(K), ""])
            }
            let V = B.visibleCommands(A).map((K) => {
                return F(B.subcommandTerm(K), B.subcommandDescription(K))
            });
            if (V.length > 0) Y = Y.concat(["Commands:", I(V), ""]);
            return Y.join(`
`)
        }
        padWidth(A, B) {
            return Math.max(B.longestOptionTermLength(A, B), B.longestGlobalOptionTermLength(A, B), B.longestSubcommandTermLength(A, B), B.longestArgumentTermLength(A, B))
        }
        wrap(A, B, Q, Z = 40) {
            let G = new RegExp(`[\\n][${" \\f\\t\\v   -   　\uFEFF"}]+`);
            if (A.match(G)) return A;
            let F = B - Q;
            if (F < Z) return A;
            let I = A.slice(0, Q),
                Y = A.slice(Q).replace(`\r
`, `
`),
                W = " ".repeat(Q),
                X = `\\s${"​"}`,
                V = new RegExp(`
|.{1,${F-1}}([${X}]|$)|[^${X}]+?([${X}]|$)`, "g"),
                K = Y.match(V) || [];
            return I + K.map((C, H) => {
                if (C === `
`) return "";
                return (H > 0 ? W : "") + C.trimEnd()
            }).join(`
`)
        }
    }
    BR8.Help = BcB
});
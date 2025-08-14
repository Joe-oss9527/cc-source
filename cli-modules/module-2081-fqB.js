var fqB = E((vqB) => {
    Object.defineProperty(vqB, "__esModule", {
        value: !0
    });
    vqB.PluggableAuthHandler = void 0;
    var R98 = sx1(),
        im = W$0(),
        O98 = W1("child_process"),
        J$0 = W1("fs");
    class X$0 {
        constructor(A) {
            if (!A.command) throw new Error("No command provided.");
            if (this.commandComponents = X$0.parseCommand(A.command), this.timeoutMillis = A.timeoutMillis, !this.timeoutMillis) throw new Error("No timeoutMillis provided.");
            this.outputFile = A.outputFile
        }
        retrieveResponseFromExecutable(A) {
            return new Promise((B, Q) => {
                let Z = O98.spawn(this.commandComponents[0], this.commandComponents.slice(1), {
                        env: {
                            ...process.env,
                            ...Object.fromEntries(A)
                        }
                    }),
                    D = "";
                Z.stdout.on("data", (F) => {
                    D += F
                }), Z.stderr.on("data", (F) => {
                    D += F
                });
                let G = setTimeout(() => {
                    return Z.removeAllListeners(), Z.kill(), Q(new Error("The executable failed to finish within the timeout specified."))
                }, this.timeoutMillis);
                Z.on("close", (F) => {
                    if (clearTimeout(G), F === 0) try {
                        let I = JSON.parse(D),
                            Y = new im.ExecutableResponse(I);
                        return B(Y)
                    } catch (I) {
                        if (I instanceof im.ExecutableResponseError) return Q(I);
                        return Q(new im.ExecutableResponseError(`The executable returned an invalid response: ${D}`))
                    } else return Q(new R98.ExecutableError(D, F.toString()))
                })
            })
        }
        async retrieveCachedResponse() {
            if (!this.outputFile || this.outputFile.length === 0) return;
            let A;
            try {
                A = await J$0.promises.realpath(this.outputFile)
            } catch (Q) {
                return
            }
            if (!(await J$0.promises.lstat(A)).isFile()) return;
            let B = await J$0.promises.readFile(A, {
                encoding: "utf8"
            });
            if (B === "") return;
            try {
                let Q = JSON.parse(B);
                if (new im.ExecutableResponse(Q).isValid()) return new im.ExecutableResponse(Q);
                return
            } catch (Q) {
                if (Q instanceof im.ExecutableResponseError) throw Q;
                throw new im.ExecutableResponseError(`The output file contained an invalid response: ${B}`)
            }
        }
        static parseCommand(A) {
            let B = A.match(/(?:[^\s"]+|"[^"]*")+/g);
            if (!B) throw new Error(`Provided command: "${A}" could not be parsed.`);
            for (let Q = 0; Q < B.length; Q++)
                if (B[Q][0] === '"' && B[Q].slice(-1) === '"') B[Q] = B[Q].slice(1, -1);
            return B
        }
    }
    vqB.PluggableAuthHandler = X$0
});
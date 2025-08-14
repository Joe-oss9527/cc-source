var IQ0 = E((WC) => {
    var __dirname = "/home/runner/code/tmp/claude-cli-external-build-2236/node_modules/spawn-rx/lib/src",
        kz = WC && WC.__assign || function() {
            return kz = Object.assign || function(A) {
                for (var B, Q = 1, Z = arguments.length; Q < Z; Q++) {
                    B = arguments[Q];
                    for (var D in B)
                        if (Object.prototype.hasOwnProperty.call(B, D)) A[D] = B[D]
                }
                return A
            }, kz.apply(this, arguments)
        },
        E94 = WC && WC.__rest || function(A, B) {
            var Q = {};
            for (var Z in A)
                if (Object.prototype.hasOwnProperty.call(A, Z) && B.indexOf(Z) < 0) Q[Z] = A[Z];
            if (A != null && typeof Object.getOwnPropertySymbols === "function") {
                for (var D = 0, Z = Object.getOwnPropertySymbols(A); D < Z.length; D++)
                    if (B.indexOf(Z[D]) < 0 && Object.prototype.propertyIsEnumerable.call(A, Z[D])) Q[Z[D]] = A[Z[D]]
            }
            return Q
        },
        U94 = WC && WC.__spreadArray || function(A, B, Q) {
            if (Q || arguments.length === 2) {
                for (var Z = 0, D = B.length, G; Z < D; Z++)
                    if (G || !(Z in B)) {
                        if (!G) G = Array.prototype.slice.call(B, 0, Z);
                        G[Z] = B[Z]
                    }
            }
            return A.concat(G || Array.prototype.slice.call(B))
        };
    Object.defineProperty(WC, "__esModule", {
        value: !0
    });
    WC.findActualExecutable = M$1;
    WC.spawnDetached = FQ0;
    WC.spawn = J61;
    WC.spawnDetachedPromise = N94;
    WC.spawnPromise = L94;
    var Y61 = W1("path"),
        w94 = W1("net"),
        W61 = W1("fs"),
        mk = kcA(),
        gcA = hcA(),
        $94 = W1("child_process"),
        q94 = kB1(),
        dcA = process.platform === "win32",
        sa = q94.default("spawn-rx");

    function ucA(A) {
        try {
            return W61.statSync(A)
        } catch (B) {
            return null
        }
    }

    function mcA(A) {
        if (A.match(/[\\/]/)) return sa("Path has slash in directory, bailing"), A;
        var B = Y61.join(".", A);
        if (ucA(B)) return sa("Found executable in currect directory: ".concat(B)), W61.realpathSync(B);
        var Q = process.env.PATH.split(dcA ? ";" : ":");
        for (var Z = 0, D = Q; Z < D.length; Z++) {
            var G = D[Z],
                F = Y61.join(G, A);
            if (ucA(F)) return W61.realpathSync(F)
        }
        return sa("Failed to find executable anywhere in path"), A
    }

    function M$1(A, B) {
        if (process.platform !== "win32") return {
            cmd: mcA(A),
            args: B
        };
        if (!W61.existsSync(A)) {
            var Q = [".exe", ".bat", ".cmd", ".ps1"];
            for (var Z = 0, D = Q; Z < D.length; Z++) {
                var G = D[Z],
                    F = mcA("".concat(A).concat(G));
                if (W61.existsSync(F)) return M$1(F, B)
            }
        }
        if (A.match(/\.ps1$/i)) {
            var I = Y61.join(process.env.SYSTEMROOT, "System32", "WindowsPowerShell", "v1.0", "PowerShell.exe"),
                Y = ["-ExecutionPolicy", "Unrestricted", "-NoLogo", "-NonInteractive", "-File", A];
            return {
                cmd: I,
                args: Y.concat(B)
            }
        }
        if (A.match(/\.(bat|cmd)$/i)) {
            var I = Y61.join(process.env.SYSTEMROOT, "System32", "cmd.exe"),
                W = U94(["/C", A], B, !0);
            return {
                cmd: I,
                args: W
            }
        }
        if (A.match(/\.(js)$/i)) {
            var I = process.execPath,
                J = [A];
            return {
                cmd: I,
                args: J.concat(B)
            }
        }
        return {
            cmd: A,
            args: B
        }
    }

    function FQ0(A, B, Q) {
        var Z = M$1(A, B !== null && B !== void 0 ? B : []),
            D = Z.cmd,
            G = Z.args;
        if (!dcA) return J61(D, G, Object.assign({}, Q || {}, {
            detached: !0
        }));
        var F = [D].concat(G),
            I = Y61.join(__dirname, "..", "..", "vendor", "jobber", "Jobber.exe"),
            Y = kz(kz({}, Q !== null && Q !== void 0 ? Q : {}), {
                detached: !0,
                jobber: !0
            });
        return sa("spawnDetached: ".concat(I, ", ").concat(F)), J61(I, F, Y)
    }

    function J61(A, B, Q) {
        Q = Q !== null && Q !== void 0 ? Q : {};
        var Z = new mk.Observable(function(D) {
            var {
                stdin: G,
                jobber: F,
                split: I,
                encoding: Y
            } = Q, W = E94(Q, ["stdin", "jobber", "split", "encoding"]), J = M$1(A, B), X = J.cmd, V = J.args;
            sa("spawning process: ".concat(X, " ").concat(V.join(), ", ").concat(JSON.stringify(W)));
            var K = $94.spawn(X, V, W),
                C = function(N) {
                    return function(R) {
                        if (R.length < 1) return;
                        if (Q.echoOutput)(N === "stdout" ? process.stdout : process.stderr).write(R);
                        var O = "<< String sent back was too long >>";
                        try {
                            if (typeof R === "string") O = R.toString();
                            else O = R.toString(Y || "utf8")
                        } catch (P) {
                            O = "<< Lost chunk of process output for ".concat(A, " - length was ").concat(R.length, ">>")
                        }
                        D.next({
                            source: N,
                            text: O
                        })
                    }
                },
                H = new mk.Subscription;
            if (Q.stdin)
                if (K.stdin) H.add(Q.stdin.subscribe({
                    next: function(N) {
                        return K.stdin.write(N)
                    },
                    error: D.error.bind(D),
                    complete: function() {
                        return K.stdin.end()
                    }
                }));
                else D.error(new Error("opts.stdio conflicts with provided spawn opts.stdin observable, 'pipe' is required"));
            var z = null,
                $ = null,
                L = !1;
            if (K.stdout) $ = new mk.AsyncSubject, K.stdout.on("data", C("stdout")), K.stdout.on("close", function() {
                $.next(!0), $.complete()
            });
            else $ = mk.of(!0);
            if (K.stderr) z = new mk.AsyncSubject, K.stderr.on("data", C("stderr")), K.stderr.on("close", function() {
                z.next(!0), z.complete()
            });
            else z = mk.of(!0);
            return K.on("error", function(N) {
                L = !0, D.error(N)
            }), K.on("close", function(N) {
                L = !0;
                var R = mk.merge($, z).pipe(gcA.reduce(function(O) {
                    return O
                }, !0));
                if (N === 0) R.subscribe(function() {
                    return D.complete()
                });
                else R.subscribe(function() {
                    var O = new Error("Failed with exit code: ".concat(N));
                    O.exitCode = N, O.code = N, D.error(O)
                })
            }), H.add(new mk.Subscription(function() {
                if (L) return;
                if (sa("Killing process: ".concat(X, " ").concat(V.join())), Q.jobber) w94.connect("\\\\.\\pipe\\jobber-".concat(K.pid)), setTimeout(function() {
                    return K.kill()
                }, 5000);
                else K.kill()
            })), H
        });
        return Q.split ? Z : Z.pipe(gcA.map(function(D) {
            return D === null || D === void 0 ? void 0 : D.text
        }))
    }

    function ccA(A) {
        return new Promise(function(B, Q) {
            var Z = "";
            A.subscribe({
                next: function(D) {
                    return Z += D
                },
                error: function(D) {
                    var G = new Error("".concat(Z, `
`).concat(D.message));
                    if ("exitCode" in D) G.exitCode = D.exitCode, G.code = D.exitCode;
                    Q(G)
                },
                complete: function() {
                    return B(Z)
                }
            })
        })
    }

    function lcA(A) {
        return new Promise(function(B, Q) {
            var Z = "",
                D = "";
            A.subscribe({
                next: function(G) {
                    return G.source === "stdout" ? Z += G.text : D += G.text
                },
                error: function(G) {
                    var F = new Error("".concat(Z, `
`).concat(G.message));
                    if ("exitCode" in G) F.exitCode = G.exitCode, F.code = G.exitCode, F.stdout = Z, F.stderr = D;
                    Q(F)
                },
                complete: function() {
                    return B([Z, D])
                }
            })
        })
    }

    function N94(A, B, Q) {
        if (Q === null || Q === void 0 ? void 0 : Q.split) return lcA(FQ0(A, B, kz(kz({}, Q !== null && Q !== void 0 ? Q : {}), {
            split: !0
        })));
        else return ccA(FQ0(A, B, kz(kz({}, Q !== null && Q !== void 0 ? Q : {}), {
            split: !1
        })))
    }

    function L94(A, B, Q) {
        if (Q === null || Q === void 0 ? void 0 : Q.split) return lcA(J61(A, B, kz(kz({}, Q !== null && Q !== void 0 ? Q : {}), {
            split: !0
        })));
        else return ccA(J61(A, B, kz(kz({}, Q !== null && Q !== void 0 ? Q : {}), {
            split: !1
        })))
    }
});
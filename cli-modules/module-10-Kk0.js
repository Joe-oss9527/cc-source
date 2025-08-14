var Kk0 = E((Dg8, Vk0) => {
    var UtB = W1("path"),
        Jk0 = Qk0(),
        Xk0 = Zk0(),
        wtB = Wk0(),
        $tB = process.platform === "win32",
        qtB = /\.(?:com|exe)$/i,
        NtB = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;

    function LtB(A) {
        A.file = Jk0(A);
        let B = A.file && wtB(A.file);
        if (B) return A.args.unshift(A.file), A.command = B, Jk0(A);
        return A.file
    }

    function MtB(A) {
        if (!$tB) return A;
        let B = LtB(A),
            Q = !qtB.test(B);
        if (A.options.forceShell || Q) {
            let Z = NtB.test(B);
            A.command = UtB.normalize(A.command), A.command = Xk0.command(A.command), A.args = A.args.map((G) => Xk0.argument(G, Z));
            let D = [A.command].concat(A.args).join(" ");
            A.args = ["/d", "/s", "/c", `"${D}"`], A.command = process.env.comspec || "cmd.exe", A.options.windowsVerbatimArguments = !0
        }
        return A
    }

    function RtB(A, B, Q) {
        if (B && !Array.isArray(B)) Q = B, B = null;
        B = B ? B.slice(0) : [], Q = Object.assign({}, Q);
        let Z = {
            command: A,
            args: B,
            options: Q,
            file: void 0,
            original: {
                command: A,
                args: B
            }
        };
        return Q.shell ? Z : MtB(Z)
    }
    Vk0.exports = RtB
});
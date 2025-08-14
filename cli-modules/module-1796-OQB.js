var OQB = E((ci5, RQB) => {
    var MQB = W1("fs"),
        zR6 = (A) => MQB.readFileSync(A, "utf-8"),
        ER6 = (A) => new Promise((B, Q) => {
            MQB.readFile(A, "utf-8", (Z, D) => {
                if (Z) Q(Z);
                else B(D)
            })
        });
    RQB.exports = {
        LDD_PATH: "/usr/bin/ldd",
        readFileSync: zR6,
        readFile: ER6
    }
});
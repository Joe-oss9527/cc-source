var YSA = E((y45, ISA) => {
    var {
        Transform: LyQ
    } = W1("node:stream"), {
        Console: MyQ
    } = W1("node:console"), RyQ = process.versions.icu ? "✅" : "Y ", OyQ = process.versions.icu ? "❌" : "N ";
    ISA.exports = class A {
        constructor({
            disableColors: B
        } = {}) {
            this.transform = new LyQ({
                transform(Q, Z, D) {
                    D(null, Q)
                }
            }), this.logger = new MyQ({
                stdout: this.transform,
                inspectOptions: {
                    colors: !B && !0
                }
            })
        }
        format(B) {
            let Q = B.map(({
                method: Z,
                path: D,
                data: {
                    statusCode: G
                },
                persist: F,
                times: I,
                timesInvoked: Y,
                origin: W
            }) => ({
                Method: Z,
                Origin: W,
                Path: D,
                "Status code": G,
                Persistent: F ? RyQ : OyQ,
                Invocations: Y,
                Remaining: F ? 1 / 0 : I - Y
            }));
            return this.logger.table(Q), this.transform.read().toString()
        }
    }
});
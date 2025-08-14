var yX1 = E((ud0) => {
    Object.defineProperty(ud0, "__esModule", {
        value: !0
    });
    var vd0 = W1("fs"),
        bd0 = W1("path"),
        fd0 = jQ(),
        fl1, hd0 = "Modules";

    function DU9() {
        try {
            return W1.cache ? Object.keys(W1.cache) : []
        } catch (A) {
            return []
        }
    }

    function GU9() {
        let A = W1.main && W1.main.paths || [],
            B = DU9(),
            Q = {},
            Z = {};
        return B.forEach((D) => {
            let G = D,
                F = () => {
                    let I = G;
                    if (G = bd0.dirname(I), !G || I === G || Z[I]) return;
                    if (A.indexOf(G) < 0) return F();
                    let Y = bd0.join(I, "package.json");
                    if (Z[I] = !0, !vd0.existsSync(Y)) return F();
                    try {
                        let W = JSON.parse(vd0.readFileSync(Y, "utf8"));
                        Q[W.name] = W.version
                    } catch (W) {}
                };
            F()
        }), Q
    }

    function FU9() {
        if (!fl1) fl1 = GU9();
        return fl1
    }
    var IU9 = () => {
            return {
                name: hd0,
                setupOnce() {},
                processEvent(A) {
                    return A.modules = {
                        ...A.modules,
                        ...FU9()
                    }, A
                }
            }
        },
        gd0 = fd0.defineIntegration(IU9),
        YU9 = fd0.convertIntegrationFnToClass(hd0, gd0);
    ud0.Modules = YU9;
    ud0.modulesIntegration = gd0
});